/**
 * 認証 API クライアント（Flask バックエンド連携）
 * セッション Cookie ベース（credentials: 'include'）
 */

async function request(url, options = {}) {
  const res = await fetch(url, {
    credentials: 'include',
    ...options,
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const err = new Error(data.error || 'リクエストに失敗しました')
    err.status = res.status
    err.data = data
    throw err
  }
  return data
}

/** ログイン */
export function login({ email, password }) {
  return request('/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })
}

/** ログアウト */
export function logout() {
  return request('/api/logout', { method: 'POST' })
}

/** ログイン状態確認 */
export function fetchMe() {
  return request('/api/me')
}

/** アカウント新規登録 */
export function registerAccount({ name, email, password }) {
  return request('/api/accounts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password }),
  })
}
