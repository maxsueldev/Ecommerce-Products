export function formatCurrency(value: number) {
  return `R$ ${value.toFixed(2)}`;
}

export async function searchCep(value: string) {
  const cleanCEP = value.replace(/\D/g, "");

  if (cleanCEP.length !== 8) return;

  try {
    const response = await fetch(`https://viacep.com.br/ws/${cleanCEP}/json/`);

    const data = await response.json();

    if (data.erro) {
      console.log("CEP não encontrado");
      return;
    }

    return data;
  } catch (error) {
    console.error("Erro ao consultar CEP:", error);
  }
}
