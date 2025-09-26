import API from '../API/API';
import type { User } from '../Types/User';

export default class UserServices {

  async login (dados: User) {
    console.log(dados)
    const response = await API.post('/sessions', dados)

    if (response) {
      localStorage.setItem("email", response.data.user.email)
      localStorage.setItem("password", response.data.user.password)
      localStorage.setItem("token", response.data.token)

      return true
    }

    return
  }

  async cadastrar (dados: User) {
    return API.post('/user', dados)
  }

  usuarioAutenticado () {
    return localStorage.getItem("token") != undefined ? true : false
  }

  async logout () {
    localStorage.removeItem("token")
    localStorage.removeItem("nome")
    localStorage.removeItem("email")
  }
}