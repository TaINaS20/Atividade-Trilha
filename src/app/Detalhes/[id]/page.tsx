"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import Header from "../../../Componentes/Header";
import style from "./style.module.css";
import botao from "../../../assets/Arrow.png";
import useBookStore from "../../../Store/BookStore";
import Modal from "../../../Componentes/Modal/Modal";
import type { Livros } from "../../../Types/Livros";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import UserServices from "../../../Services/UserServices";
import Image from "next/image";

const userService = new UserServices();

export default function LivroDetalhes() {
  const params = useParams();
  const id = params?.id as string;
  const [livro, setLivro] = useState<Livros | null>(null);
  const addToBook = useBookStore.getState().addToBook;
  const [showModal, setShowModal] = useState(false);
  const router = useRouter();

  useEffect(() => {
    async function fetchLivro() {
      try {
        const response = await axios.get(`http://localhost:3001/livros/${id}`);
        setLivro(response.data);
      } catch (error) {
        console.error("Erro ao buscar o livro:", error);
      }
    }
    if (id) fetchLivro();
  }, [id]);

  if (!livro) {
    return <p>Carregando...</p>;
  }

  const handleAdd = () => {
    if (!userService.usuarioAutenticado()) {
      setShowModal(true);
      return;
    } else {
      addToBook(livro);
      alert("Produto adicionado!");
    }
  };

  function handleModalLogin(confirm: boolean) {
    setShowModal(false);
    if (confirm) {
      router.push("/");
    }
  }

  return (
    <>
      <Header />
      <div className={style.container}>
        <div className={style.cabecalho}>
          <Link href="/Home">
            <Image src={botao} alt="voltar" className={style.botao} />
          </Link>
          <h2>Detalhes do Livro</h2>
        </div>

        <div className={style.conteudo}>
          <div className={style.dcapa}>
            <img src={livro.capa} alt={livro.titulo} className={style.capa} />
          </div>
          <div className={style.info}>
            <div className={style.cabeca}>
              <h1 className={style.tit}>{livro.titulo}</h1>
              <h3 className={style.aut}>{livro.autor}</h3>
            </div>
            <div className={style.sino}>
              <p className={style.palavra}>Sinopse</p>
              <p className={style.sinopse}>{livro.sinopse}</p>
            </div>
          </div>
        </div>

        <div className={style.botaoPreco}>
          <button className={style.bot} onClick={handleAdd}>
            <p>R${Number(livro.preco).toFixed(2)}</p>
            <p>Adicionar ao carrinho</p>
          </button>
        </div>

        {showModal && (
          <Modal
            onConfirm={() => handleModalLogin(true)}
            onCancel={() => handleModalLogin(false)}
          />
        )}
      </div>
    </>
  );
}
