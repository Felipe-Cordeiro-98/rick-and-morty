const dictionary = {
    alive: "Vivo",
    dead: "Morto",
    human: "Humano",
    alien: "Alienígena",
    male: "Masculino",
    female: "Feminino",
};

export function characterDictionary(text) {
    if (!text) return "Desconhecido";

    const value = text.toLowerCase().trim();

    return dictionary[value] ?? "Desconhecido";
}
