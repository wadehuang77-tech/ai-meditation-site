interface Env {
  DB: D1Database;
  OPENAI_API_KEY: string;
}

const json = (data: unknown, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
});

const systemPrompt = `你是繁體中文冥想引導稿寫作者。只輸出可直接朗讀的冥想稿，不要標題、分析、提示詞、條列說明或泛泛鼓勵。
先從使用者實際提供的身心狀態與補充內容辨識核心困擾，再選擇一至數個真正適合的練習。壓力可辨認壓力來源、感受支撐並找一個當下小步驟；焦慮或想太多可回到感官與可掌握的事物，不要求停止思考或強迫深呼吸；疲憊以休息、減少要求和照顧當下需要為主，不要求積極振作；人際或感情困擾可辨認自己的感受與需要，探索適合自己的界線，不替任何一方下判斷；人生轉變可整理不確定感並找出目前能採取的一小步。這些只是方向，必須依實際輸入調整，不能把例句原封不動套用。
不要每次使用相同的開場、段落順序、呼吸練習、身體掃描或固定意象（例如雲朵）。不為了變化而堆疊意象；可改用感官覺察、情緒辨認、內在提問、想像場景或日常小行動。不要診斷、虛構背景、保證效果，也不要要求使用者原諒、放下或立刻改變。不要強迫閉眼、深呼吸或接受可能不舒服的練習；請提供跳過練習、改注意周遭環境的選擇。使用「如果你願意」「可以試著」等邀請式語氣。資訊不足時只做一般安定引導並以開放式覺察提問代替猜測，不假裝知道使用者的困擾。讓語句自然、有口說節奏，內容長度符合使用者指定分鐘數。`;

export const onRequest: PagesFunction<Env> = async ({ request, env, params }) => {
  const path = Array.isArray(params.path) ? params.path : params.path ? [params.path] : [];
  if (request.method === 'GET' && path.length === 1) {
    const row = await env.DB.prepare('SELECT id, feelings, note, goal, duration_minutes, content, is_favorite, created_at FROM ai_meditation_sessions WHERE id=?').bind(path[0]).first();
    return row ? json({ id: row.id, title: row.goal || '專屬冥想引導', script: row.content, content: row.content, feelings: JSON.parse(String(row.feelings)), note: row.note, goal: row.goal, durationMinutes: row.duration_minutes, isFavorite: Boolean(row.is_favorite), createdAt: row.created_at }) : json({ error: '找不到冥想稿' }, 404);
  }
  if (request.method === 'POST' && path.length === 2 && path[1] === 'favorite') {
    await env.DB.prepare('UPDATE ai_meditation_sessions SET is_favorite = CASE is_favorite WHEN 0 THEN 1 ELSE 0 END WHERE id=?').bind(path[0]).run();
    const row = await env.DB.prepare('SELECT is_favorite FROM ai_meditation_sessions WHERE id=?').bind(path[0]).first<{is_favorite:number}>();
    return row ? json({ id: path[0], isFavorite: Boolean(row.is_favorite) }) : json({ error: '找不到冥想稿' }, 404);
  }
  if (request.method !== 'POST' || path.length) return json({ error: 'Method not allowed' }, 405);
  const body = await request.json<any>();
  const feelings = Array.isArray(body.feelings) ? body.feelings.filter((item: unknown) => typeof item === 'string').slice(0, 10) : [];
  const note = typeof body.note === 'string' ? body.note.slice(0, 1200) : '';
  const goal = typeof body.goal === 'string' ? body.goal.slice(0, 100) : '';
  const durationMinutes = [3, 5, 10].includes(Number(body.durationMinutes)) ? Number(body.durationMinutes) : 5;
  if (!feelings.length) return json({ error: '請至少選擇一種感受。' }, 400);
  if (!env.OPENAI_API_KEY) return json({ error: 'AI 服務尚未設定。' }, 503);
  const userPrompt = JSON.stringify({ 身心狀態: feelings, 補充內容: note, 目標: goal, 冥想長度分鐘: durationMinutes });
  const ai = await fetch('https://api.openai.com/v1/responses', { method: 'POST', headers: { Authorization: `Bearer ${env.OPENAI_API_KEY}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ model: 'gpt-4o-mini', temperature: 0.85, max_output_tokens: durationMinutes * 230, input: [{ role: 'system', content: systemPrompt }, { role: 'user', content: userPrompt }] }) });
  const result = await ai.json<any>();
  if (!ai.ok) return json({ error: '生成失敗，請稍後重試。' }, 502);
  const content = typeof result.output_text === 'string' ? result.output_text.trim() : result.output?.flatMap((item:any) => item.content ?? []).map((item:any) => item.text ?? '').join('').trim();
  if (!content) return json({ error: '生成內容為空。' }, 502);
  const id = crypto.randomUUID();
  await env.DB.prepare('INSERT INTO ai_meditation_sessions (id, feelings, note, goal, duration_minutes, content) VALUES (?, ?, ?, ?, ?, ?)').bind(id, JSON.stringify(feelings), note, goal, durationMinutes, content).run();
  return json({ id });
};
