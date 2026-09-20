
import React, { useEffect } from "react";
import {
  FaFacebook,
  FaYoutube,
  FaInstagram,
} from "react-icons/fa";

import logo from "../assets/Ipral-icon.png";
import hero from "../assets/Ipr_fundo.png";
import ide from "../assets/IDE.jpeg";
import Conferencia from "../assets/Conferencia.png";
import EBF from "../assets/EBF.jpeg";

import "../style/Home.css";


function Home() {
  const currentYear = new Date().getFullYear();

  const reels = [
    "https://www.instagram.com/p/DcYVQJAR_m-/",
    "https://www.instagram.com/p/DcH_hvQzC12/",
  ];

  const eventos = [
    {
      imagem: ide,
      titulo: "Conference: A Urgência do IDE",
      data: "22 de Agosto • 17h e 19h",
      local: "Igreja Presbiteriana Renovada - Abreu e Lima",
    },
    {
      imagem: Conferencia,
      titulo: "Conference: A Urgência do IDE",
      data: "31 de Janeiro • 15h às 17h / 19h às 21h",
      local: "Igreja Presbiteriana Renovada - Abreu e Lima",
    },
    {
      imagem: EBF,
      titulo: "EBF - Escola Bíblica de Férias",
      data: "20 de Julho • 14h",
      local: "Igreja Presbiteriana Renovada - Abreu e Lima",
    },
  ];

  const comentarios = [
    {
      inicial: "A",
      nome: "Ana Clara",
      tempo: "Há 2 dias",
      mensagem: "O culto de domingo foi maravilhoso! A palavra falou muito ao meu coração.",
      curtidas: 12,
    },
    {
      inicial: "M",
      nome: "Marcos Silva",
      tempo: "Há 3 dias",
      mensagem: "Adorei a programação de jovens! Louvor, comunhão e palavra de qualidade.",
      curtidas: 8,
    },
    {
      inicial: "J",
      nome: "Juliana Santos",
      tempo: "Há 5 dias",
      mensagem: "A vigília de oração foi poderosa! Senti a presença de Deus.",
      curtidas: 15,
    },
    {
      inicial: "P",
      nome: "Pedro Almeida",
      tempo: "Há 1 dia",
      mensagem: "O culto de jovens foi incrível! Louvor cheio de energia e palavra edificante.",
      curtidas: 10,
    },
    {
      inicial: "C",
      nome: "Camila Rocha",
      tempo: "Há 4 dias",
      mensagem: "Participei do culto da família e senti muita paz. Foi uma bênção para todos nós.",
      curtidas: 7,
    },
  ];

  useEffect(() => {
    const processInstagram = () => {
      window.instgrm?.Embeds?.process();
    };

    if (window.instgrm) {
      processInstagram();
      return;
    }

    let script = document.querySelector(
      'script[src="https://www.instagram.com/embed.js"]'
    );

    if (!script) {
      script = document.createElement("script");
      script.src = "https://www.instagram.com/embed.js";
      script.async = true;
      document.body.appendChild(script);
    }

    script.addEventListener("load", processInstagram);

    return () => {
      script.removeEventListener("load", processInstagram);
    };
  }, []);

  return (
    <div className="site">

      {/* NAVBAR */}
      <nav className="navbar" id="inicio">
        <div className="logo">
          <img src={logo} alt="Logo da Igreja" />
        </div>

        <div className="cabecalho">
          <h2>Igreja Presbiteriana Renovada</h2>
        </div>

        <ul className="menu">
          <li><a href="#inicio">Início</a></li>
          <li><a href="#quem-somos">Quem Somos</a></li>
          <li><a href="#eventos">Eventos</a></li>
          <li><a href="#comentarios">Comentários</a></li>

          <li className="redes">
            <a href="https://www.facebook.com/IPRABREUELIMA"
              target="_blank" rel="noopener noreferrer"
              className="btn-facebook" aria-label="Facebook">
              <FaFacebook />
            </a>

            <a href="https://www.youtube.com/@Iprabreuelima"
              target="_blank" rel="noopener noreferrer"
              className="btn-youtube" aria-label="YouTube">
              <FaYoutube />
            </a>

            <a href="https://www.instagram.com/iprabreuelima/"
              target="_blank" rel="noopener noreferrer"
              className="btn-instagram" aria-label="Instagram">
              <FaInstagram />
            </a>
          </li>
        </ul>
      </nav>

      {/* HERO */}
      <section
        className="hero"
        style={{ backgroundImage: `url(${hero})` }}
      >
        <div className="overlay">
          <div className="hero-text">
            <h1>
              Juntos na fé,
              <br />
              transformados pelo amor.
            </h1>

            <p>
              Uma igreja de portas abertas para acolher,
              amar e transformar vidas através da Palavra de Deus.
            </p>

            <a href="#quem-somos" className="btn-principal">
              PARTICIPE CONOSCO
            </a>
          </div>
        </div>
      </section>

      {/* QUEM SOMOS */}
      <section id="quem-somos" className="quem-somos">
        <h2>👥 QUEM SOMOS NÓS</h2>

        <p>Somos uma igreja bíblica e acolhedora.</p>

        <p>
          Nosso propósito é levar esperança, promover
          comunhão e fazer discípulos de Jesus.
        </p>

        <a href="#eventos" className="btn-principal">
          SAIBA MAIS
        </a>
      </section>

      {/* EVENTOS */}
      <section id="eventos" className="eventos">
        <h2>📅 PRÓXIMOS EVENTOS</h2>

        <div className="cards">
          {eventos.map((evento, index) => (
            <article className="evento" key={index}>
              <img src={evento.imagem} alt={evento.titulo} />

              <div className="evento-info">
                <h3>{evento.titulo}</h3>
                <p>📅 {evento.data}</p>
                <p>📍 {evento.local}</p>
              </div>

              <button type="button">SAIBA MAIS</button>
            </article>
          ))}
        </div>

        <button className="todos-eventos" type="button">
          VER TODOS OS EVENTOS
        </button>
      </section>

      {/* REELS INSTAGRAM */}
      <section className="reels-section">
        <h2>📹 REELS DO INSTAGRAM</h2>

        <div className="Rells">
          {reels.map((url, index) => (
            <blockquote
              key={index}
              className="instagram-media reel"
              data-instgrm-permalink={url}
              data-instgrm-version="14"
            />
          ))}
        </div>
      </section>

      {/* COMENTÁRIOS */}
      <section id="comentarios" className="comentarios">
        <h2>💬 COMENTÁRIOS</h2>

        <div className="lista-comentarios">
          {comentarios.map((comentario, index) => (
            <article className="comentario" key={index}>
              <div className="avatar">
                {comentario.inicial}
              </div>

              <div>
                <strong>{comentario.nome}</strong>
                <span>{comentario.tempo}</span>
                <p>{comentario.mensagem}</p>
                <small>❤️ {comentario.curtidas}</small>
              </div>
            </article>
          ))}
        </div>

        <button className="todos-comentarios" type="button">
          VER TODOS OS COMENTÁRIOS
        </button>
      </section>

      {/* RODAPÉ */}
      <footer className="footer">
        <div className="footer-container">

          <div className="footer-col col-about">
            <h3 className="footer-logo">
              Igreja Presbiteriana Renovada
            </h3>

            <p className="footer-text">
              Uma igreja de portas abertas para acolher,
              amar e transformar vidas através da Palavra de Deus.
            </p>

            <div className="social-links">
              <a href="https://www.instagram.com/iprabreuelima/"
                target="_blank" rel="noopener noreferrer">
                <FaInstagram /> Instagram
              </a>

              <a href="https://www.youtube.com/@Iprabreuelima"
                target="_blank" rel="noopener noreferrer">
                <FaYoutube /> YouTube
              </a>
            </div>
          </div>

          <div className="footer-col col-links">
            <h4 className="col-title">Navegação</h4>

            <ul>
              <li><a href="#inicio">Início</a></li>
              <li><a href="#quem-somos">Quem Somos</a></li>
              <li><a href="#eventos">Eventos</a></li>
              <li><a href="#comentarios">Comentários</a></li>
            </ul>
          </div>

          <div className="footer-col col-contact">
            <h4 className="col-title">Atendimento e Cultos</h4>

            <p>📍 <strong>Endereço:</strong> Rua Principal, Nº 100 - Centro</p>
            <p>📞 <strong>Telefone:</strong> (00) 99999-9999</p>
            <p>⛪ <strong>Cultos:</strong> Domingos às 19h | Quartas às 19h30</p>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            © {currentYear} Igreja Presbiteriana Renovada.
            Todos os direitos reservados.
          </p>
        </div>
      </footer>

    </div>
  );
}

export default Home;
