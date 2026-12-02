import React, { useState } from 'react';
import { LogIn, Mail, Lock, AlertCircle } from 'lucide-react';
import api from '../services/api';
import varestLogo from '../assets/varest-logo.jpg';

export default function Login({ onLoginSucesso, onIrParaCadastro }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setErro('');
    setCarregando(true);

    try {
      const response = await api.post('/auth/login', {
        email,
        senha,
      });
      onLoginSucesso(response.data);
    } catch (error) {
      console.log(error);
      const msg = error.response?.data?.mensagem || 'Falha ao autenticar. Verifique suas credenciais.';
      setErro(msg);
    } finally {
      setCarregando(false);
    }
  }

  // Atalho para teste rápido caso o usuário queira entrar sem backend ativo
  function handleDemoLogin() {
    onLoginSucesso({
      id: 99,
      nome: 'Gustavo Silva',
      email: 'gustavo@varest.com.br',
    });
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

      {/* Right Pane - Clean Login Form */}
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
              Entrar
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', margin: 0 }}>
              Acesse sua conta VARest.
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
              <label className="form-label">E-mail corporativo ou técnico</label>
              <div className="input-container">
                <Mail size={18} className="input-icon" />
                <input
                  type="email"
                  required
                  placeholder="analista@futebol.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="form-input"
                />
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: '1.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label className="form-label">Senha de acesso</label>
              </div>
              <div className="input-container">
                <Lock size={18} className="input-icon" />
                <input
                  type="password"
                  required
                  placeholder="••••••••••••"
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
              <LogIn size={18} />
              {carregando ? 'Autenticando...' : 'Acessar Central'}
            </button>
          </form>

          {/* Atalho Demo e Ir para Cadastro */}
          <div
            style={{
              marginTop: '1.75rem',
              paddingTop: '1.25rem',
              borderTop: '1px solid var(--border-subtle)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem',
              textAlign: 'center',
            }}
          >
            <button
              type="button"
              onClick={handleDemoLogin}
              style={{
                background: 'none',
                border: '1px dashed var(--border-strong)',
                color: 'var(--pitch-turf-hover)',
                padding: '0.55rem',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.8rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              ⚡ Acesso Rápido de Demonstração
            </button>

            <button
              type="button"
              onClick={onIrParaCadastro}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-secondary)',
                fontSize: '0.85rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.3rem',
              }}
            >
              Novo no VARest? <strong style={{ color: 'var(--text-primary)' }}>Criar conta analista</strong>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
