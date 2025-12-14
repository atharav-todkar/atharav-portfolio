export default function Page() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      <div className="max-w-4xl mx-auto px-6 py-16">

        <h1 className="text-4xl font-bold mb-2">
          Atharav Todkar
        </h1>
        <p className="text-lg mb-1">
          Electronics & Telecommunication Engineer
        </p>
        <p className="text-gray-600 mb-8">
          IoT • Embedded Systems • VLSI
        </p>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">About</h2>
          <p>
            Internship-ready engineer with hands-on experience in IoT systems,
            VLSI RTL design, patents, IEEE research, and real-world deployments.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">Projects</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li><b>IoT-Based Pearl Farm Health Regulator</b> – ₹6L funded, patent & IEEE paper</li>
            <li><b>Smart Surveillance Theft Detection</b> – RS-485, GSM, GPS</li>
            <li><b>Low Power Digital Watch Core</b> – Verilog, VLSI</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">Contact</h2>
          <p>Email: atharavtodkar@gmail.com</p>
          <p>LinkedIn: atharav-todkar</p>
        </section>

      </div>
    </main>
  );
}
