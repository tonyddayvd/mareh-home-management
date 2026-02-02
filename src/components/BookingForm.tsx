'use client';

import React, { useState, useEffect } from 'react';
import { calculatePrice } from '@/modules/financial/pricingEngine';
import { businessRules } from '@/config/businessRules';
import { Minus, Plus, Check, Info } from 'lucide-react';
import clsx from 'clsx';

export default function BookingForm() {
    // State for Room Counts
    const [roomCounts, setRoomCounts] = useState<{ [key: string]: number }>({
        bedroom: 1,
        bathroom: 1,
        kitchen: 1,
        livingRoom: 1
    });

    // State for Options
    const [suppliesRequested, setSuppliesRequested] = useState(false);
    const [coupon, setCoupon] = useState('');
    const [activeCoupon, setActiveCoupon] = useState(false); // Simulate validation

    // State for Pricing Result
    const [priceDetails, setPriceDetails] = useState<any>(null);

    // Update price whenever inputs change
    useEffect(() => {
        const result = calculatePrice({
            roomCounts,
            suppliesRequested,
            hasCoupon: activeCoupon,
            isFirstTime: true // Taking assumption for demo
        });
        setPriceDetails(result);
    }, [roomCounts, suppliesRequested, activeCoupon]);

    const updateCount = (type: string, delta: number) => {
        setRoomCounts(prev => ({
            ...prev,
            [type]: Math.max(0, (prev[type] || 0) + delta)
        }));
    };

    const validateCoupon = () => {
        if (coupon.toUpperCase() === 'PARCEIRO25') {
            setActiveCoupon(true);
            alert('Cupom aplicado! 25% OFF');
        } else {
            alert('Cupom inválido (Tente: PARCEIRO25)');
            setActiveCoupon(false);
        }
    };

    if (!priceDetails) return null;

    return (
        <div className="max-w-md mx-auto bg-white min-h-screen pb-20 sm:min-h-full sm:rounded-xl sm:shadow-lg overflow-hidden">
            <div className="bg-teal-700 text-white p-6">
                <h1 className="text-2xl font-bold">Agendar Limpeza</h1>
                <p className="opacity-90 text-sm">Monte seu pacote personalizado</p>
            </div>

            <div className="p-6 space-y-8">
                {/* 1. Seleção de Cômodos */}
                <section>
                    <h2 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                        <span className="bg-teal-100 text-teal-800 w-6 h-6 rounded-full flex items-center justify-center text-xs">1</span>
                        Quais cômodos quer limpar?
                    </h2>
                    <div className="space-y-3">
                        {Object.entries(businessRules.services.basePrices).map(([key, price]) => (
                            <div key={key} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                                <div>
                                    <div className="font-medium capitalize text-gray-700">{key === 'livingRoom' ? 'Sala' : key === 'bedroom' ? 'Quarto' : key === 'bathroom' ? 'Banheiro' : 'Cozinha'}</div>
                                    <div className="text-xs text-gray-500">R$ {price.toFixed(2)} /un</div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <button
                                        onClick={() => updateCount(key, -1)}
                                        className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-teal-600 hover:bg-teal-50"
                                    >
                                        <Minus size={16} />
                                    </button>
                                    <span className="w-6 text-center font-bold text-gray-800">{roomCounts[key]}</span>
                                    <button
                                        onClick={() => updateCount(key, 1)}
                                        className="w-8 h-8 rounded-full bg-teal-600 text-white flex items-center justify-center hover:bg-teal-700 shadow-sm"
                                    >
                                        <Plus size={16} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* 2. Insumos */}
                <section>
                    <h2 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                        <span className="bg-teal-100 text-teal-800 w-6 h-6 rounded-full flex items-center justify-center text-xs">2</span>
                        Material de Limpeza
                    </h2>
                    <div
                        onClick={() => setSuppliesRequested(!suppliesRequested)}
                        className={clsx(
                            "cursor-pointer p-4 rounded-lg border-2 transition-all flex items-center justify-between",
                            suppliesRequested ? "border-teal-500 bg-teal-50" : "border-gray-200"
                        )}
                    >
                        <div>
                            <div className="font-medium text-gray-900">Quero produtos Mareh</div>
                            <div className="text-xs text-gray-500 max-w-[200px]">Levamos todo o material necessário (químicos, panos e equipamentos).</div>
                        </div>
                        <div className={clsx("w-6 h-6 rounded-full border flex items-center justify-center", suppliesRequested ? "bg-teal-500 border-teal-500" : "border-gray-300")}>
                            {suppliesRequested && <Check size={14} className="text-white" />}
                        </div>
                    </div>
                    {suppliesRequested && (
                        <p className="text-xs text-teal-600 mt-2 text-right font-medium">+ R$ {businessRules.services.suppliesCost.toFixed(2)}</p>
                    )}
                </section>

                {/* 3. Cupom */}
                <section>
                    <h2 className="font-semibold text-gray-800 mb-2 text-sm">Possui indicação?</h2>
                    <div className="flex gap-2">
                        <input
                            type="text"
                            placeholder="Digite o código"
                            value={coupon}
                            onChange={(e) => setCoupon(e.target.value)}
                            className="flex-1 p-2 border border-gray-300 rounded-md text-sm uppercase tracking-wider"
                        />
                        <button
                            onClick={validateCoupon}
                            disabled={activeCoupon}
                            className="bg-gray-800 text-white px-4 py-2 rounded-md text-sm font-medium disabled:opacity-50"
                        >
                            {activeCoupon ? 'Aplicado' : 'Validar'}
                        </button>
                    </div>
                </section>

                {/* 4. Resumo Financeiro */}
                <div className="border-t pt-6 space-y-2">
                    <div className="flex justify-between text-sm text-gray-500">
                        <span>Subtotal</span>
                        <span>R$ {priceDetails.subtotal.toFixed(2)}</span>
                    </div>
                    {activeCoupon && (
                        <div className="flex justify-between text-sm text-green-600">
                            <span>Desconto Parceiro</span>
                            <span>- R$ {priceDetails.discount.toFixed(2)}</span>
                        </div>
                    )}

                    <div className="flex justify-between items-end mt-4">
                        <span className="font-bold text-gray-900 text-lg">Total</span>
                        <span className="font-bold text-gray-900 text-2xl">R$ {priceDetails.finalPrice.toFixed(2)}</span>
                    </div>

                    <div className="bg-blue-50 p-4 rounded-lg mt-4 border border-blue-100">
                        <h3 className="font-semibold text-blue-900 text-sm mb-2 flex items-center gap-2">
                            <Info size={16} /> Pagamento Inteligente
                        </h3>
                        <div className="flex justify-between text-sm mb-1">
                            <span className="text-blue-800">Sinal para agendar (20%):</span>
                            <span className="font-bold text-blue-900">R$ {priceDetails.downPayment.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Restante pós-serviço (80%):</span>
                            <span className="text-gray-600">R$ {priceDetails.remainder.toFixed(2)}</span>
                        </div>
                    </div>
                </div>

                <button className="w-full bg-teal-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-teal-700 transition-colors mt-4">
                    Continuar para Agenda
                </button>
            </div>
        </div>
    );
}
