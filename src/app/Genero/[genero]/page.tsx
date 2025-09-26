"use client";
import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { useDebounce } from "use-debounce"; // Opcional
import Header from "../../../Componentes/Header";
import style from "./style.module.css";
import { FiSearch } from "react-icons/fi";
import botao from "../../../assets/Arrow.png";
import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

interface Livro {
  id: string | number;
  titulo: string;
  autor: string;
  preco: number | string;
  capa: string;
  genero?: string;
}

export default function GeneroPage() {
  const params = useParams();
  const generoParam = params?.genero as string;
  const genero = decodeURIComponent(generoParam || "");
  console.log(genero);
  const [livros, setLivros] = useState<Livro[]>([]);
  const [filtro, setFiltro] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [debouncedFiltro] = useDebounce(filtro, 300);

  useEffect(() => {
    async function fetchLivrosPorGenero() {
      if (!genero) {
        setLivros([]);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const apiUrl = "http://localhost:3001";
        const response = await axios.get(
          `${apiUrl}/livros?genero_like=${encodeURIComponent(genero)}`
        );

        console.log("Resposta da API:", response.data);

        let lista: Livro[] = [];
        if (Array.isArray(response.data)) {
          lista = response.data;
        } else if (response.data?.livros && Array.isArray(response.data.livros)) {
          lista = response.data.livros;
        } else {
          console.warn("Formato da resposta da API inesperado:", response.data);
        }

        setLivros(lista);
      } catch (error) {
        console.error("Erro ao buscar livros do gênero:", error);
        setError("Erro ao carregar livros. Tente novamente.");
        setLivros([]);
      } finally {
        setLoading(false);
      }
    }

    fetchLivrosPorGenero();
  }, [genero]);

  const livrosFiltrados = React.useMemo(() => {
    if (!livros.length) return [];
    return livros.filter((livro) =>
      livro.titulo.toLowerCase().includes(debouncedFiltro.toLowerCase())
    );
  }, [livros, debouncedFiltro]);

  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setFiltro(e.target.value);
  }, []);

  if (loading) {
    return (
      <>
        <Header />
        <div className={style.loading}>Carregando livros...</div>
      </>
    );
  }

  return (
    <>
      <Header />
      <div className={style.input1}>
        <FiSearch className={style.icon} aria-hidden="true" />
        <input
          type="text"
          placeholder="Pesquisar por título"
          value={filtro}
          onChange={handleSearchChange}
          className={style.input}
          aria-label="Pesquisar livros por título"
        />
      </div>
      <div className={style.cabecalho}>
        <Link href="/Home" aria-label="Voltar para a home">
          <Image 
            src={botao} 
            alt="Ícone de voltar" 
            className={style.botao} 
            width={24} 
            height={24}
          />
        </Link>
        <h1 className={style.titulo}>{genero || "Gênero não encontrado"}</h1>
      </div>
      {error && <div className={style.error} role="alert">{error}</div>}
      <div className={style.livros} aria-label={`Lista de livros do gênero ${genero}`}>
        {livrosFiltrados.length > 0 ? (
          livrosFiltrados.map((livro) => (
            <Link
              key={livro.id}
              href={`/Detalhes/${livro.id}`}
              className={style.card}
              prefetch={false}
            >
              <div className={style.dcapa}>
                <Image
                  src={livro.capa}
                  alt={`${livro.titulo} - capa do livro`}
                  className={style.capa}
                  width={150}
                  height={200}
                  unoptimized={true} // Temporário: remove após configurar next.config.js
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "/fallback-book-cover.jpg"; // Adicione esta imagem em /public/
                    target.alt = "Capa indisponível";
                  }}
                />
              </div>
              <div className={style.detalhes}>
                <div className={style.detalhe1}>
                  <h3 className={style.cardTitulo}>{livro.titulo}</h3>
                  <p className={style.cardAutor}>{livro.autor}</p>
                </div>
                <div className={style.detalhe2}>
                  <p className={style.cardPreco}>
                    R$ {Number(livro.preco).toFixed(2).replace(".", ",")}
                  </p>
                </div>
              </div>
            </Link>
          ))
        ) : (
          <p className={style.noResults}>
            {filtro ? "Nenhum livro encontrado para esta busca." : `Nenhum livro encontrado para o gênero ${genero}.`}
          </p>
        )}
      </div>
    </>
  );
}