const wait = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms))

export const mockApi = {
  async otp(mobile) {
    await wait(700)
    return { success: /^\d{10}$/.test(mobile), demoOtp: '123456' }
  },
  async verifyOtp(code) {
    await wait(600)
    return { success: code === '123456' }
  },
  async sellerRegistration(data) {
    await wait(900)
    return { success: true, status: data?.resubmit ? 'Pending' : 'Pending', message: 'Demo seller approval in progress' }
  },
  async approveSeller() {
    await wait(1200)
    return { success: true, status: 'Approved' }
  },
  async searchProducts(query = '') {
    await wait(350)
    const { products } = await import('../data/mockData')
    return products.filter((item) => item.name.toLowerCase().includes(query.toLowerCase()) || item.category.toLowerCase().includes(query.toLowerCase()))
  },
}
