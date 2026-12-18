export const STORAGE_CUSTOMERS = 'coleus:customers'
export const STORAGE_ORDERS = 'coleus:orders'
export const STORAGE_SESSION = 'coleus:customer-session'

export function getCustomers(): any[] {
  try { return JSON.parse(globalThis.localStorage?.getItem(STORAGE_CUSTOMERS) || '[]') } catch { return [] }
}
export function saveCustomers(customers: any[]) {
  globalThis.localStorage?.setItem(STORAGE_CUSTOMERS, JSON.stringify(customers))
}
export function getOrders(): any[] {
  try { return JSON.parse(globalThis.localStorage?.getItem(STORAGE_ORDERS) || '[]') } catch { return [] }
}
export function saveOrders(orders: any[]) {
  globalThis.localStorage?.setItem(STORAGE_ORDERS, JSON.stringify(orders))
}
export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 9)
}
