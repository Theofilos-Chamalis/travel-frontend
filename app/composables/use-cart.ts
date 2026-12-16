import { createSharedComposable, useLocalStorage } from '@vueuse/core';

export interface CartItem extends Booking {
  slug: string;
  tripName: string;
}

/** Bookings on hold, kept in this browser. */
export const useCart = createSharedComposable(() => {
  const items = useLocalStorage<CartItem[]>('cart', [], {
    initOnMounted: true,
  });

  const add = (booking: Booking, { slug, name }: Trip) => {
    items.value = [...items.value, { ...booking, slug, tripName: name }];
  };

  const remove = (id: string) => {
    items.value = items.value.filter((item) => item.id !== id);
  };

  const total = computed(() =>
    items.value.reduce((sum, { totalCents }) => sum + totalCents, 0),
  );

  return { items, total, add, remove };
});
