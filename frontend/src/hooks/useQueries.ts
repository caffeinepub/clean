import { useQuery, useMutation } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Product } from '../backend';

export function useGetAllProducts() {
  const { actor, isFetching } = useActor();

  return useQuery<Product[]>({
    queryKey: ['products'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllProducts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetProductById(id: bigint) {
  const { actor, isFetching } = useActor();

  return useQuery<Product>({
    queryKey: ['product', id.toString()],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not ready');
      return actor.getProductById(id);
    },
    enabled: !!actor && !isFetching,
  });
}

export function usePlaceOrder() {
  const { actor } = useActor();

  return useMutation<bigint, Error, {
    customerName: string;
    email: string;
    shippingAddress: string;
    items: Array<[bigint, bigint]>;
  }>({
    mutationFn: async ({ customerName, email, shippingAddress, items }) => {
      if (!actor) throw new Error('Actor not ready');
      return actor.placeOrder(customerName, email, shippingAddress, items);
    },
  });
}
