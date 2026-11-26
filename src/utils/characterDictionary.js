const dictionary = {
    alive: "Vivo",
    dead: "Morto",
    human: "Humano",
    male: "Masculino",
    female: "Feminino",
};

export function characterDictionary(text) {
    const value = text.toLowerCase();

    if (!dictionary[value]) {
        return "Desconhecido";
    }

    return dictionary[value];
}
