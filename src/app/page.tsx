"use client";
import Image from "next/image";
import img from "../assets/Picture.png";
import logo from "../assets/Logo.png";
import { useForm } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useRouter } from "next/navigation";
import style from "./Login/style.module.css";
import UserServices from "../Services/UserServices";
const userSchema = z.object({
  password: z
    .string()
    .nonempty("O campo senha está vazio")
    .min(6, "A senha deve ter 6 caracteres"),
  email: z
    .string()
    .nonempty("O campo e-mail está vazio")
    .email("E-mail inválido"),
});
type User = z.infer<typeof userSchema>;

// Importe ou defina UserServices corretamente
const userService = new UserServices();

export default function Login() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<User>({
    resolver: zodResolver(userSchema),
  });

  async function onSubmit(data: User) {
    setLoading(true);
    const response = await userService.login(data);
    if (response) {
      router.push("/Home");
    } else {
      alert("Usuário ou senha inválidos");
    }
    setLoading(false);
  }

  return (
    <div className={style.main}>
      <div className={style.img}>
        <Image src={img} alt="fundo" className={style.fundo} />
      </div>
      <div className={style.form}>
        <div className={style.barra}>
          <Image src={logo} alt="logo" className={style.logo} />
        </div>
        <div className={style.inicio}>
          <p className={style.bv}>Bem vindo(a)!</p>
          <p className={style.entrar}>Entre na sua conta</p>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className={style.formulario}>
          <label>E-mail:</label>
          <input
            type="text"
            placeholder="Digite aqui seu email"
            className={style.input}
            {...register("email")}
          />
          {errors.email && (
            <span className={style.erro}>{errors.email.message}</span>
          )}
          <label>Senha:</label>
          <input
            type="password"
            placeholder="Digite aqui sua senha"
            className={style.input}
            {...register("password")}
          />
          {errors.password && (
            <span className={style.erro}>{errors.password.message}</span>
          )}

          <div className={style.botoes}>
            <button type="submit" className={style.botao1} disabled={loading}>
              {loading ? "Entrando..." : "Entrar"}
            </button>
            <button type="button" className={style.botao2} disabled={loading}>
              Cadastre-se
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
