/**
 * Mareh Home Management - Regras de Negócio Globais
 * Este arquivo concentra todas as variáveis que podem mudar sem necessidade de refatoração profunda.
 */

export const businessRules = {
  financial: {
    currency: 'BRL',
    downPaymentPercentage: 0.20, // 20% de sinal obrigatório
    cancellationWindowHours: 6, // Horas antes do serviço para reembolso do sinal
    penaltyPercentage: 0.20, // 20% retido se cancelar em cima da hora (cobre deslocamento)
  },
  
  commissions: {
    partner: {
      firstTime: {
        discountClient: 0.25, // 25% OFF para cliente
        commissionPartner: 0.25 // 25% Comissão para parceiro
      },
      recurring: {
        discountClient: 0.05, // 5% OFF para cliente
        commissionPartner: 0.05 // 5% Comissão para parceiro
      }
    }
  },

  fidelity: {
    servicesForReward: 10, // A cada 10 limpezas
    rewardDiscount: 1.00 // 100% OFF (Voucher grátis)
  },

  services: {
    // Estimativas de tempo (em minutos) para cálculo de disponibilidade
    timeEstimates: {
      bedroom: 45,
      bathroom: 60,
      kitchen: 90,
      livingRoom: 45
    },
    // Preços base (exemplo, deve ser ajustado conforme mercado)
    basePrices: {
      bedroom: 30.00,
      bathroom: 40.00,
      kitchen: 50.00,
      livingRoom: 35.00
    },
    suppliesCost: 25.00 // Custo fixo se o cliente pedir produtos da empresa
  }
};
