import React, { useState } from 'react';
import { UserPlus, ArrowLeft, Mail, Lock, User, AlertCircle } from 'lucide-react';
import api from '../services/api';
import varestLogo from '../assets/varest-logo.jpg';

export default function Register({ onVoltarLogin, onLoginSucesso }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setErro('');
    setCarregando(true);

    try {
      const response = await api.post('/auth/register', {
        nome,
        email,
        senha,
      });
      console.log(response.data);
      onLoginSucesso({ nome, email });
    } catch (error) {
      console.log(error);
      const msg = error.response?.data?.mensagem || 'Erro ao realizar cadastro de analista.';
      setErro(msg);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className="auth-wrapper">
      {/* Left Pane - Logo Showcase */}
      <div
        className="auth-hero-pane"
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
        }}
      >
        <div className="auth-hero-pitch" />

        <div
          style={{
            position: 'relative',
            zIndex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1.75rem',
          }}
        >
          <div
            style={{
              width: '260px',
              height: '260px',
              borderRadius: '50%',
              overflow: 'hidden',
              backgroundColor: '#f3f2ee',
              boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.55), 0 0 0 6px rgba(16, 185, 129, 0.18)',
            }}
          >
            <img
              src={varestLogo}
              alt="VARest"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
          </div>

          <p
            style={{
              color: '#a7c4b5',
              fontSize: '1.05rem',
              fontWeight: 500,
              margin: 0,
              letterSpacing: '-0.01em',
            }}
          >
            Gestão de clubes, atletas e partidas.
          </p>
        </div>
      </div>

      {/* Right Pane */}
      <div className="auth-form-pane">
        <div className="auth-card">
          <div style={{ marginBottom: '2rem' }}>
            <h1
              style={{
                fontSize: '1.65rem',
                fontWeight: 800,
                letterSpacing: '-0.02em',
                color: 'var(--text-primary)',
                margin: '0 0 0.35rem 0',
              }}
            >
              Criar conta
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', margin: 0 }}>
              Preencha seus dados para começar.
            </p>
          </div>

          {erro && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                backgroundColor: '#fef2f2',
                border: '1px solid #fecaca',
                color: '#b91c1c',
                padding: '0.75rem 1rem',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.85rem',
                marginBottom: '1.25rem',
              }}
            >
              <AlertCircle size={18} style={{ flexShrink: 0 }} />
              <span>{erro}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Nome completo</label>
              <div className="input-container">
                <User size={18} className="input-icon" />
                <input
                  type="text"
                  required
                  placeholder="Gustavo Silva"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  className="form-input"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">E-mail corporativo ou técnico</label>
              <div className="input-container">
                <Mail size={18} className="input-icon" />
                <input
                  type="email"
                  required
                  placeholder="gustavo@varest.com.br"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="form-input"
                />
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: '1.75rem' }}>
              <label className="form-label">Defina sua senha</label>
              <div className="input-container">
                <Lock size={18} className="input-icon" />
                <input
                  type="password"
                  required
                  placeholder="Mínimo 6 caracteres"
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  className="form-input"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={carregando}
              className="btn-primary"
              style={{ width: '100%', padding: '0.85rem' }}
            >
              <UserPlus size={18} />
              {carregando ? 'Registrando...' : 'Cadastrar no VARest'}
            </button>
          </form>

          <div
            style={{
              marginTop: '1.75rem',
              paddingTop: '1.25rem',
              borderTop: '1px solid var(--border-subtle)',
              textAlign: 'center',
            }}
          >
            <button
              type="button"
              onClick={onVoltarLogin}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--pitch-turf-hover)',
                fontSize: '0.875rem',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
              }}
            >
              <ArrowLeft size={16} /> Voltar para o Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
