import { useState, useCallback } from 'react';
import type { Payment } from '@/types';

interface CreatePaymentParams {
  amount: number;
  description: string;
  payerEmail: string;
  payerName: string;
  method: 'pix' | 'credit_card' | 'debit_card' | 'boleto';
  cardToken?: string;
  installments?: number;
}

interface UseMercadoPagoReturn {
  loading: boolean;
  error: string | null;
  createPayment: (params: CreatePaymentParams) => Promise<Partial<Payment> | null>;
  checkPaymentStatus: (paymentId: string) => Promise<string>;
}

// Hook para integração com Mercado Pago
// EM PRODUÇÃO: Substitua as chamadas simuladas por chamadas reais à API do Mercado Pago
// Documentação: https://www.mercadopago.com.br/developers

export const useMercadoPago = (accessToken: string): UseMercadoPagoReturn => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createPayment = useCallback(async (params: CreatePaymentParams): Promise<Partial<Payment> | null> => {
    setLoading(true);
    setError(null);

    try {
      // ==================================================================
      // MODO DESENVOLVIMENTO - Simulação
      // ==================================================================
      // Para usar em produção, substitua este bloco por:
      // 
      // const response = await fetch('https://api.mercadopago.com/v1/payments', {
      //   method: 'POST',
      //   headers: {
      //     'Authorization': `Bearer ${accessToken}`,
      //     'Content-Type': 'application/json',
      //   },
      //   body: JSON.stringify({
      //     transaction_amount: params.amount,
      //     description: params.description,
      //     payment_method_id: params.method,
      //     payer: {
      //       email: params.payerEmail,
      //       first_name: params.payerName,
      //     },
      //   }),
      // });
      // const data = await response.json();
      // ==================================================================

      await new Promise(resolve => setTimeout(resolve, 1500));

      // Verifica se access token está configurado
      if (!accessToken || accessToken.trim() === '') {
        throw new Error('Access Token do Mercado Pago não configurado. Configure em Admin > Configurações > Mercado Pago.');
      }

      const mockPaymentId = `MP${Date.now()}`;
      
      const basePayment: Partial<Payment> = {
        mercadoPagoId: mockPaymentId,
        amount: params.amount,
        method: params.method,
        status: 'pending',
        createdAt: new Date(),
      };

      if (params.method === 'pix') {
        // Gera QR Code PIX (simulação)
        return {
          ...basePayment,
          qrCode: '00020101021226870014br.gov.bcb.pix2565pix.mercadopago.com/checkout/1234567890123456789012345678901234567890',
          qrCodeBase64: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAYAAACtWK6eAAAABHNCSVQICAgIfAhkiAAAAAlwSFlzAAALEgAACxIB0t1+/AAAABZ0RVh0Q3JlYXRpb24gVGltZQAxMS8wOS8xM5DWrmoAAAAcdEVYdFNvZnR3YXJlAEFkb2JlIEZpcmV3b3JrcyBDUzVxteM2AAABG0lEQVR4nO3BMQEAAADCoPVPbQ0PoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAvA0M5wABi3hj/AAAAABJRU5ErkJggg==',
          expiresAt: new Date(Date.now() + 30 * 60 * 1000), // 30 minutos
        };
      }

      if (params.method === 'boleto') {
        return {
          ...basePayment,
          ticketUrl: `https://www.mercadopago.com.br/checkout/v1/print?preference-id=${mockPaymentId}`,
          expiresAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 dias
        };
      }

      // Cartão de crédito/débito - simula aprovação
      return {
        ...basePayment,
        status: 'approved',
        paidAt: new Date(),
      };

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao processar pagamento');
      return null;
    } finally {
      setLoading(false);
    }
  }, [accessToken]);

  const checkPaymentStatus = useCallback(async (_paymentId: string): Promise<string> => {
    try {
      // ==================================================================
      // MODO DESENVOLVIMENTO - Simulação
      // ==================================================================
      // Para usar em produção:
      // const response = await fetch(`https://api.mercadopago.com/v1/payments/${paymentId}`, {
      //   headers: { 'Authorization': `Bearer ${accessToken}` },
      // });
      // const data = await response.json();
      // return data.status;
      // ==================================================================
      
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Simula consulta de status
      return 'approved';
    } catch (err) {
      return 'error';
    }
  }, []);

  return {
    loading,
    error,
    createPayment,
    checkPaymentStatus,
  };
};

export default useMercadoPago;
