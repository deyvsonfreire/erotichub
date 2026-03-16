'use client';

import { useState } from 'react';
import Link from 'next/link';

const AGE_GATE_KEY = 'eroshub_age_gate_v1';

export default function AgeGate() {
    const [visible, setVisible] = useState(() => {
        if (typeof window === 'undefined') {
            return false;
        }
        return !window.localStorage.getItem(AGE_GATE_KEY);
    });

    function handleAccept() {
        window.localStorage.setItem(AGE_GATE_KEY, 'accepted');
        setVisible(false);
    }

    if (!visible) {
        return null;
    }

    return (
        <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="w-full max-w-lg bg-white rounded-2xl p-6 shadow-card">
                <h2 className="text-2xl font-bold text-gray-900 mb-3">Aviso 18+</h2>
                <p className="text-sm text-gray-600 mb-5">
                    Este ambiente possui conteúdo adulto e é destinado exclusivamente a maiores de 18 anos.
                    Ao continuar, você declara que atende esse requisito.
                </p>
                <button
                    onClick={handleAccept}
                    className="w-full py-3 rounded-xl bg-[#4A2C6A] hover:bg-[#3A1C5A] text-white font-semibold transition-colors"
                >
                    Sou maior de 18 anos e desejo entrar
                </button>
                <div className="mt-4 text-xs text-gray-500 text-center">
                    <Link href="/termos" className="text-[#E25352] hover:underline">
                        Termos de Uso
                    </Link>
                    {' '}•{' '}
                    <Link href="/privacidade" className="text-[#E25352] hover:underline">
                        Política de Privacidade
                    </Link>
                </div>
            </div>
        </div>
    );
}
