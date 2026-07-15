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
 * 認証 API（Flask /api/* エンドポイント）
 */
import { apiFetch } from './api.js'

/**
 * @returns {Promise<{ login: boolean, user?: { account_id: number, name: string, email: string } }>}
 */
export async function fetchMe() {
  let response
  try {
    response = await fetch('/api/me', { credentials: 'include' })
  } catch {
    return { login: false }
  }

  let data = null
  const text = await response.text()
  if (text) {
    try {
      data = JSON.parse(text)
    } catch {
      return { login: false }
    }
  }

  if (!response.ok || !data?.login) {
    return { login: false }
  }

  return data
}

/**
 * @param {string} email
 * @param {string} password
 */
export function login(email, password) {
  return apiFetch('/api/login', {
    method: 'POST',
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
/**
 * @param {string} name
 * @param {string} email
 * @param {string} password
 */
export function register(name, email, password) {
  return apiFetch('/api/accounts', {
    method: 'POST',
    body: JSON.stringify({ name, email, password }),
  })
}

export function logout() {
  return apiFetch('/api/logout', { method: 'POST' })
}
