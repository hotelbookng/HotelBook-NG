import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-2xl font-bold text-blue-700">
              HotelBook NG
            </h1>
            <p className="text-xs text-gray-500">
              Book hotels across Nigeria
            </p>
          </div>

          <div className="flex gap-3">
            <Link
              href="/login"
              className="px-4 py-2 text-sm font-medium"
            >
              Login
            </Link>

            <Link
              href="/register"
              className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
            >
              Register
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-blue-700 px-6 py-20 text-white">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="text-4xl font-bold md:text-5xl">
            Find Your Perfect Hotel
          </h2>

          <p className="mt-4 text-lg text-blue-100">
            Discover and book comfortable hotels anywhere in Nigeria.
          </p>

          {/* Search */}
          <div className="mt-10 rounded-2xl bg-white p-4 text-left shadow-xl">
            <div className="grid gap-4 md:grid-cols-4">
              <div>
                <label className="text-sm font-semibold text-gray-700">
                  Location
                </label>
                <input
                  type="text"
                  placeholder="e.g. Abuja"
                  className="mt-2 w-full rounded-lg border px-4 py-3 text-gray-900 outline-none"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-700">
                  Check-in
                </label>
                <input
                  type="date"
                  className="mt-2 w-full rounded-lg border px-4 py-3 text-gray-900 outline-none"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-700">
                  Check-out
                </label>
                <input
                  type="date"
                  className="mt-2 w-full rounded-lg border px-4 py-3 text-gray-900 outline-none"
                />
              </div>

              <div className="flex items-end">
                <button
                  type="button"
                  className="w-full rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800"
                >
                  Search Hotels
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Hotels */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-8">
          <h2 className="text-3xl font-bold">
            Featured Hotels
          </h2>
          <p className="mt-2 text-gray-600">
            Explore popular places to stay in Nigeria.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              name: "Premium Hotel Abuja",
              location: "Abuja, Nigeria",
              price: "₦45,000",
            },
            {
              name: "Royal Palace Hotel",
              location: "Kano, Nigeria",
              price: "₦35,000",
            },
            {
              name: "Savannah View Hotel",
              location: "Kaduna, Nigeria",
              price: "₦30,000",
            },
          ].map((hotel) => (
            <div
              key={hotel.name}
              className="overflow-hidden rounded-2xl bg-white shadow-md"
            >
              <div className="flex h-48 items-center justify-center bg-gray-200">
                <span className="text-gray-500">
                  Hotel Image
                </span>
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-bold">
                      {hotel.name}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      📍 {hotel.location}
                    </p>
                  </div>

                  <span className="rounded bg-yellow-100 px-2 py-1 text-sm font-semibold">
                    ⭐ 4.5
                  </span>
                </div>

                <div className="mt-5 flex items-center justify-between">
                  <div>
                    <span className="text-xl font-bold">
                      {hotel.price}
                    </span>

                    <span className="text-sm text-gray-500">
                      {" "}
                      / night
                    </span>
                  </div>

                  <button
                    type="button"
                    className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
                  >
                    View Hotel
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why HotelBook NG */}
      <section className="bg-white px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-center text-3xl font-bold">
            Why Book With HotelBook NG?
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border p-6 text-center">
              <div className="text-4xl">🏨</div>

              <h3 className="mt-4 text-xl font-bold">
                Quality Hotels
              </h3>

              <p className="mt-2 text-gray-600">
                Discover hotels and rooms that match your needs.
              </p>
            </div>

            <div className="rounded-xl border p-6 text-center">
              <div className="text-4xl">🔒</div>

              <h3 className="mt-4 text-xl font-bold">
                Secure Booking
              </h3>

              <p className="mt-2 text-gray-600">
                Your booking information is handled securely.
              </p>
            </div>

            <div className="rounded-xl border p-6 text-center">
              <div className="text-4xl">🇳🇬</div>

              <h3 className="mt-4 text-xl font-bold">
                Across Nigeria
              </h3>

              <p className="mt-2 text-gray-600">
                Find accommodation in cities across Nigeria.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 px-6 py-8 text-center text-white">
        <h3 className="text-xl font-bold">
          HotelBook NG
        </h3>

        <p className="mt-2 text-sm text-gray-400">
          Your trusted hotel booking platform in Nigeria.
        </p>

        <p className="mt-5 text-xs text-gray-500">
          © 2026 HotelBook NG. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
