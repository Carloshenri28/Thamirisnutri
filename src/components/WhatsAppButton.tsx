export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/5532999999999?text=Olá%20Thamiris%2C%20gostaria%20de%20agendar%20uma%20consulta."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Fale no WhatsApp"
      className="fixed bottom-5 right-5 z-50 transition-transform hover:scale-110"
    >
      <img src="/whatsapp.png" alt="WhatsApp" className="h-14 w-14 drop-shadow-lg" />
    </a>
  );
}
