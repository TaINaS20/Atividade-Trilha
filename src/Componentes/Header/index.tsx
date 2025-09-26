import style from "./style.module.css";
import icon from "../../assets/Icon.png";
import logo from "../../assets/Logo.png";
import car from "../../assets/car.png";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useState } from "react";
import UserServices from "../../Services/UserServices";
import Modal from "../Modal/Modal";

export default function Header() {
  const router = useRouter();
  const [showModal, setShowModal] = useState(false);

  function click() {
    router.push("/Home");
  }

  function login() {
    router.push("/");
  }

  function carro() {
    const userService = new UserServices();
    if (userService.usuarioAutenticado()) {
      router.push("/carrinho");
    } else {
      setShowModal(true);
    }
  }

  function handleModal(confirm: boolean) {
    setShowModal(false);
    if (confirm) {
      router.push("/"); 
    }
  }

  return (
    <>
      <div className={style.header}>
        <div className={style.img}>
          <button type="button" onClick={click} className={style.Button} title="img">
            <Image src={logo} alt="logo" className={style.logo} />
          </button>
        </div>
        <div className={style.botoes}>
          <button className={style.user} type="button" onClick={login} title="botoes">
            <Image src={icon} alt="user" className={style.icon} />
          </button>
          <button className={style.car} type="button" onClick={carro} title="carro">
            <Image src={car} alt="car" className={style.icon} />
          </button>
        </div>
      </div>
      {showModal && (
        <Modal
          onConfirm={() => handleModal(true)}
          onCancel={() => handleModal(false)}
          mensagem="Você precisa estar logado para acessar o carrinho. Deseja ir para o login?"
        />
      )}
    </>
  );
}
