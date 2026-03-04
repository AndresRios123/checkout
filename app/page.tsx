"use client";

import { useMemo, useState } from "react";

type Item = {
  id: string;
  name: string;
  ref: string;
  color: string;
  price: number;
  qty: number;
  image: string;
};

function formatNGN(amount: number) {
  return `${amount.toFixed(2)} NGN`;
}

export default function Page() {
  // Desktop panel (igual que antes)
  const [isPayOpen, setIsPayOpen] = useState(true);
  // Mobile drawer (nuevo: separado para no dañar desktop)
  const [isPayOpenMobile, setIsPayOpenMobile] = useState(false);

  const [items, setItems] = useState<Item[]>([
    {
      id: "1",
      name: "Denim T-Shirt",
      ref: "007197456",
      color: "Blue",
      price: 7500,
      qty: 2,
      image:
        "https://5starfitnessonline.com/wp-content/uploads/2024/05/847F710B-54E2-4136-A235-C28039162735.jpg",
    },
    {
      id: "2",
      name: "Denim Pants",
      ref: "011015233",
      color: "Blue",
      price: 9000,
      qty: 3,
      image:
        "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=200&auto=format&fit=crop&q=60",
    },
    {
      id: "3",
      name: "Sony Smartwat...",
      ref: "004822981",
      color: "Black",
      price: 24500,
      qty: 1,
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&auto=format&fit=crop&q=60",
    },
    {
      id: "4",
      name: "Cognac Oxford",
      ref: "035772962",
      color: "Brown",
      price: 4500,
      qty: 1,
      image:
        "https://www.cobbler-union.com/cdn/shop/files/Cognac-Captoe-Oxford-Dress-Shoe-2_1200x.jpg?v=1690879893",
    },
  ]);

  const subtotal = useMemo(
    () => items.reduce((acc, it) => acc + it.price * it.qty, 0),
    [items]
  );

  const inc = (id: string) =>
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, qty: it.qty + 1 } : it))
    );

  const dec = (id: string) =>
    setItems((prev) =>
      prev.map((it) =>
        it.id === id ? { ...it, qty: Math.max(1, it.qty - 1) } : it
      )
    );

  const remove = (id: string) =>
    setItems((prev) => prev.filter((it) => it.id !== id));

  // Desktop widths (NO se tocan)
  const payOpenW = "lg:w-[40vw] xl:w-[36vw]";
  const payClosedW = "lg:w-[72px]";

  const cartPadRightOpen = "lg:pr-[40vw] xl:pr-[36vw]";
  const cartPadRightClosed = "lg:pr-[72px]";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* NAVBAR */}
      <header className="bg-gray-50">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-6 py-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm">
            <span className="text-lg font-semibold text-gray-900">O</span>
          </div>
          <div className="h-6 w-px bg-gray-200" />
          <h1 className="text-lg font-medium text-gray-700">
            Your Shopping Cart
          </h1>
        </div>
      </header>

      {/* CONTENIDO IZQUIERDO (desktop se ajusta al panel fijo) */}
      <main
        className={[
          "mx-auto max-w-6xl px-4 sm:px-6 pb-10 transition-all duration-300",
          // ✅ Solo afecta desde lg hacia arriba
          isPayOpen ? cartPadRightOpen : cartPadRightClosed,
        ].join(" ")}
      >
        <section className="pt-2">
          <div className="space-y-4 sm:space-y-6">
            {items.map((it) => (
              <div
                key={it.id}
                className={[
                  // ✅ En mobile apilamos; en desktop queda EXACTAMENTE igual
                  "flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6",
                ].join(" ")}
              >
                {/* CARD */}
                <div
                  className={[
                    // ✅ Mobile: columna; Desktop: fila igual que antes
                    "flex flex-1 flex-col gap-4 bg-gray-100 px-4 py-4 sm:flex-row sm:items-center sm:gap-6 sm:px-6 sm:py-5",
                  ].join(" ")}
                >
                  {/* Top row (mobile) / left (desktop): imagen + nombre */}
                  <div className="flex items-center gap-4 sm:gap-6">
                    <div className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center overflow-hidden rounded-full bg-white shadow-sm">
                      <img
                        src={it.image}
                        alt={it.name}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="min-w-0 sm:min-w-[170px]">
                      <div className="truncate text-sm font-medium text-gray-700">
                        {it.name}
                      </div>
                      <div className="text-xs text-gray-400">
                        Ref. {it.ref}
                      </div>
                    </div>
                  </div>

                  {/* Datos (mobile en grid) / (desktop como columnas) */}
                  <div className="grid grid-cols-3 items-center gap-4 sm:flex sm:flex-1 sm:items-center sm:gap-6">
                    {/* Color */}
                    <div className="text-sm text-gray-600 sm:min-w-[80px]">
                      {it.color}
                    </div>

                    {/* Cantidad */}
                    <div className="flex items-center justify-center sm:min-w-[120px] sm:justify-start">
                      <div className="flex items-center gap-3">
                        <div className="w-5 text-sm font-medium text-gray-700">
                          {it.qty}
                        </div>

                        <div className="flex flex-col gap-2">
                          <button
                            onClick={() => inc(it.id)}
                            className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-200 text-gray-700 transition hover:bg-gray-300"
                            type="button"
                            aria-label={`Increase quantity of ${it.name}`}
                          >
                            +
                          </button>
                          <button
                            onClick={() => dec(it.id)}
                            className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-200 text-gray-700 transition hover:bg-gray-300"
                            type="button"
                            aria-label={`Decrease quantity of ${it.name}`}
                          >
                            −
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Precio */}
                    <div className="text-right text-sm font-medium text-gray-700 sm:ml-auto sm:min-w-[140px]">
                      {formatNGN(it.price)}
                    </div>
                  </div>
                </div>

                {/* X afuera (mobile alineada, desktop igual) */}
                <button
                  onClick={() => remove(it.id)}
                  className="self-end sm:self-auto w-10 text-center text-gray-400 transition hover:text-red-500"
                  type="button"
                  aria-label={`Remove ${it.name}`}
                >
                  ×
                </button>
              </div>
            ))}
          </div>

          {/* Footer carrito */}
          <div className="mt-8 sm:mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              className="flex items-center gap-3 text-sm text-gray-500 transition hover:text-gray-700"
            >
              <span className="text-xl leading-none">←</span>
              <span>Back to Shop</span>
            </button>

            <div className="flex items-center justify-between sm:justify-end gap-8 sm:gap-12">
              <div className="text-sm text-gray-500">Subtotal:</div>
              <div className="text-sm font-semibold text-gray-700">
                {formatNGN(subtotal)}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* PANEL PAGO DESKTOP: FIJO, 100% ALTO (NO tocado) */}
      <aside
        className={[
          "fixed right-0 top-0 z-40 hidden h-screen bg-gray-800 transition-all duration-300 lg:block",
          isPayOpen ? payOpenW : payClosedW,
        ].join(" ")}
      >
        <button
          type="button"
          onClick={() => setIsPayOpen((v) => !v)}
          className="absolute -left-10 top-24 flex h-28 w-12 items-center justify-center rounded-l-3xl bg-gray-700"
          aria-label={isPayOpen ? "Collapse payment panel" : "Expand payment panel"}
          title={isPayOpen ? "Collapse" : "Expand"}
        >
          <div className="flex flex-col items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-gray-400" />
            <span className="h-2 w-2 rounded-full bg-yellow-400" />
            <span className="h-2 w-2 rounded-full bg-gray-400" />
          </div>
        </button>

        <div
          className={[
            "h-full transition-opacity duration-300",
            isPayOpen ? "opacity-100" : "opacity-0 pointer-events-none",
          ].join(" ")}
        >
          <div className="flex h-full flex-col">
            <div className="px-12 pt-20">
              <h2 className="text-3xl font-semibold text-yellow-400">
                Card Details
              </h2>

              <div className="mt-12 text-sm text-gray-300">
                Select Card Type
              </div>

              <div className="mt-4 flex items-center gap-10">
                <div className="flex items-center gap-2">
                  <span className="h-6 w-6 rounded-full bg-gray-100" />
                  <span className="-ml-3 h-6 w-6 rounded-full bg-gray-200" />
                </div>
                <div className="text-lg font-semibold text-gray-500">VISA</div>
                <div className="text-lg font-semibold text-gray-500">Verve</div>
              </div>

              <div className="mt-14">
                <label className="text-sm text-gray-300">Card Number</label>
                <div className="mt-3 border-b border-gray-500 pb-2">
                  <input
                    className="w-full bg-transparent text-gray-100 outline-none placeholder:text-gray-500"
                    placeholder="1234 5678 9012 3456"
                  />
                </div>
              </div>

              <div className="mt-12 grid grid-cols-2 gap-10">
                <div>
                  <label className="text-sm text-gray-300">Expiry Date</label>
                  <div className="mt-3 border-b border-gray-500 pb-2">
                    <input
                      className="w-full bg-transparent text-gray-100 outline-none placeholder:text-gray-500"
                      placeholder="MM / YY"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm text-gray-300">CVV</label>
                  <div className="mt-3 border-b border-gray-500 pb-2">
                    <input
                      className="w-full bg-transparent text-gray-100 outline-none placeholder:text-gray-500"
                      placeholder="123"
                    />
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              className="mt-auto w-full bg-yellow-400 py-10 text-lg font-semibold text-gray-800"
            >
              Checkout
            </button>
          </div>
        </div>
      </aside>

      {/* MOBILE DRAWER (nuevo estado, no afecta desktop) */}
      <div className="lg:hidden">
        {/* Botón flotante */}
        <button
          type="button"
          onClick={() => setIsPayOpenMobile((v) => !v)}
          className="fixed right-4 top-28 z-50 flex h-14 w-12 items-center justify-center rounded-2xl bg-gray-700"
          aria-label={isPayOpenMobile ? "Close payment" : "Open payment"}
        >
          <div className="flex flex-col items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-gray-400" />
            <span className="h-2 w-2 rounded-full bg-yellow-400" />
            <span className="h-2 w-2 rounded-full bg-gray-400" />
          </div>
        </button>

        {/* Overlay + drawer */}
        <div
          className={[
            "fixed inset-0 z-40 transition",
            isPayOpenMobile ? "pointer-events-auto" : "pointer-events-none",
          ].join(" ")}
        >
          <div
            className={[
              "absolute inset-0 bg-black/40 transition-opacity",
              isPayOpenMobile ? "opacity-100" : "opacity-0",
            ].join(" ")}
            onClick={() => setIsPayOpenMobile(false)}
          />

          <div
            className={[
              "absolute right-0 top-0 h-screen w-[88%] bg-gray-800 transition-transform duration-300",
              isPayOpenMobile ? "translate-x-0" : "translate-x-full",
            ].join(" ")}
          >
            <div className="flex h-full flex-col px-6 pt-14">
              <h2 className="text-3xl font-semibold text-yellow-400">
                Card Details
              </h2>

              <div className="mt-10 text-sm text-gray-300">
                Select Card Type
              </div>

              <div className="mt-4 flex items-center gap-8">
                <div className="flex items-center gap-2">
                  <span className="h-6 w-6 rounded-full bg-gray-100" />
                  <span className="-ml-3 h-6 w-6 rounded-full bg-gray-200" />
                </div>
                <div className="text-lg font-semibold text-gray-500">VISA</div>
                <div className="text-lg font-semibold text-gray-500">Verve</div>
              </div>

              <div className="mt-12">
                <label className="text-sm text-gray-300">Card Number</label>
                <div className="mt-3 border-b border-gray-500 pb-2">
                  <input
                    className="w-full bg-transparent text-gray-100 outline-none placeholder:text-gray-500"
                    placeholder="1234 5678 9012 3456"
                  />
                </div>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-8">
                <div>
                  <label className="text-sm text-gray-300">Expiry Date</label>
                  <div className="mt-3 border-b border-gray-500 pb-2">
                    <input
                      className="w-full bg-transparent text-gray-100 outline-none placeholder:text-gray-500"
                      placeholder="MM / YY"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm text-gray-300">CVV</label>
                  <div className="mt-3 border-b border-gray-500 pb-2">
                    <input
                      className="w-full bg-transparent text-gray-100 outline-none placeholder:text-gray-500"
                      placeholder="123"
                    />
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="mt-auto -mx-6 bg-yellow-400 py-8 text-lg font-semibold text-gray-800"
              >
                Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}