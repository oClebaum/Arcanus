"use client";

import React, { useState } from "react";
import {
  Shield,
  Printer,
  Menu,
  LogIn,
  Dices,
  Users,
  PlusSquare,
  LogOut,
} from "lucide-react";
import { Button } from "@/front/components/ui/Button";

export interface TopHeaderProps {
  /** Estado simulado de autenticação para validar o menu dinâmico */
  isAuthenticated?: boolean;
  onToggleAuth?: () => void;
}

/**
 * COMPONENTE DA CASCA 1: TopHeader
 * Renderizado UMA ÚNICA VEZ no topo da tela.
 * Contém o título "FIM VELADO", o botão "A4" e o botão "Menu" (p-1).
 */
export function TopHeader({
  isAuthenticated = false,
  onToggleAuth,
}: TopHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handlePrintA4 = () => {
    window.print();
  };

  return (
    <header className="w-full bg-surface-container-lowest border-b border-outline-variant sticky top-0 z-40 backdrop-blur-md bg-opacity-95 print:hidden">
      <div className="max-w-md mx-auto px-3 py-2 flex items-center justify-between relative">
        {/* Marca & Identificador Tático (Padrão Aba 3) */}
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-primary shrink-0" />
          <span
            className="font-headline text-xs font-bold tracking-wider text-primary uppercase"
            style={{ letterSpacing: "0.6px" }}
          >
            FIM VELADO
          </span>
        </div>

        {/* Ações Rápidas à Direita: A4 + Menu de Opções (p-1) */}
        <div className="flex items-center gap-1.5">
          <Button
            variant="secondary"
            onClick={handlePrintA4}
            title="Imprimir Ficha em Folha A4"
          >
            <Printer className="w-3.5 h-3.5 text-primary" />
            <span>A4</span>
          </Button>

          <Button
            variant="icon"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            title="Menu / Opções da Ficha"
            aria-expanded={isMenuOpen}
          >
            <Menu className="w-4 h-4 text-primary" />
          </Button>
        </div>

        {/* Dropdown do Menu */}
        {isMenuOpen && (
          <div className="absolute right-3 top-11 w-52 bg-surface-container border border-surface-variant rounded-lg shadow-xl py-1.5 z-50">
            <div className="px-3 py-1 border-b border-surface-variant/60 flex items-center justify-between">
              <span className="font-mono text-[10px] font-bold text-outline uppercase">
                Opções da Ficha
              </span>
              <span className="font-mono text-[9px] text-tertiary">
                {isAuthenticated ? "● Logado" : "○ Visitante"}
              </span>
            </div>

            {!isAuthenticated ? (
              /* Quando deslogado: exibe "Entrar" */
              <button
                type="button"
                onClick={() => {
                  onToggleAuth?.();
                  setIsMenuOpen(false);
                }}
                className="w-full px-3 py-2 text-left text-xs font-mono font-semibold text-on-surface hover:bg-surface-container-high flex items-center gap-2 transition-colors"
              >
                <LogIn className="w-3.5 h-3.5 text-primary" />
                <span>Entrar (Login)</span>
              </button>
            ) : (
              /* Quando logado: "Entrar" some e aparecem as opções da sessão */
              <div className="py-0.5">
                <button
                  type="button"
                  onClick={() => setIsMenuOpen(false)}
                  className="w-full px-3 py-2 text-left text-xs font-mono text-on-surface hover:bg-surface-container-high flex items-center gap-2 transition-colors"
                >
                  <Dices className="w-3.5 h-3.5 text-primary" />
                  <span>Rolar dados</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsMenuOpen(false)}
                  className="w-full px-3 py-2 text-left text-xs font-mono text-on-surface hover:bg-surface-container-high flex items-center gap-2 transition-colors"
                >
                  <Users className="w-3.5 h-3.5 text-secondary" />
                  <span>Entrar na mesa</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsMenuOpen(false)}
                  className="w-full px-3 py-2 text-left text-xs font-mono text-on-surface hover:bg-surface-container-high flex items-center gap-2 transition-colors"
                >
                  <PlusSquare className="w-3.5 h-3.5 text-tertiary" />
                  <span>Criar uma mesa</span>
                </button>
                <div className="border-t border-surface-variant/60 mt-1 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      onToggleAuth?.();
                      setIsMenuOpen(false);
                    }}
                    className="w-full px-3 py-1.5 text-left text-[11px] font-mono text-outline hover:text-primary hover:bg-surface-container-high flex items-center gap-2 transition-colors"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sair da conta</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
