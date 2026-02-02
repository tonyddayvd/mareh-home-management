import { businessRules } from '../../config/businessRules';

interface PricingInput {
    roomCounts: { [key: string]: number }; // e.g., { bedroom: 2, bathroom: 1 }
    suppliesRequested: boolean;
    hasCoupon?: boolean;
    isFirstTime?: boolean; // Used to determine commission logic
}

interface PricingResult {
    basePrice: number;
    suppliesCost: number;
    subtotal: number;
    discount: number;
    finalPrice: number;
    downPayment: number; // 20%
    remainder: number; // 80%
    partnerCommission: number;
}

export function calculatePrice(input: PricingInput): PricingResult {
    let basePrice = 0;

    // 1. Calculate base price based on rooms
    for (const [roomType, count] of Object.entries(input.roomCounts)) {
        const pricePerRoom = businessRules.services.basePrices[roomType as keyof typeof businessRules.services.basePrices] || 0;
        basePrice += pricePerRoom * count;
    }

    // 2. Add supplies cost if requested
    const suppliesCost = input.suppliesRequested ? businessRules.services.suppliesCost : 0;

    const subtotal = basePrice + suppliesCost;

    // 3. Calculate discounts and commissions
    let discountPercentage = 0;
    let commissionPercentage = 0;

    if (input.hasCoupon) {
        if (input.isFirstTime) {
            discountPercentage = businessRules.commissions.partner.firstTime.discountClient;
            commissionPercentage = businessRules.commissions.partner.firstTime.commissionPartner;
        } else {
            discountPercentage = businessRules.commissions.partner.recurring.discountClient;
            commissionPercentage = businessRules.commissions.partner.recurring.commissionPartner;
        }
    }

    const discount = subtotal * discountPercentage;
    const finalPrice = subtotal - discount;

    // 4. Split Payment (20/80 Rule)
    const downPayment = finalPrice * businessRules.financial.downPaymentPercentage;
    const remainder = finalPrice - downPayment;

    // 5. Calculate Partner Commission (based on Final Price usually, or Subtotal? 
    // Requirement says: "5% Comissão Parceiro". Usually on the paid amount. 
    // Let's assume on Final Price.)
    const partnerCommission = finalPrice * commissionPercentage;

    return {
        basePrice,
        suppliesCost,
        subtotal,
        discount,
        finalPrice,
        downPayment,
        remainder,
        partnerCommission
    };
}
