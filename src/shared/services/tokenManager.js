
class TokenManager {
  constructor() {    
    this.token = null;
    this.user = null;
  }
  
  setToken(token) {
    this.token = token || null;
  }

  getToken() {
    return this.token;
  }

}

export default new TokenManager();
