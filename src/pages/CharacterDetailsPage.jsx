import HeartIcon from "../assets/icons/heartFavorite.svg";
import PlayIcon from "../assets/icons/play.svg";
import PulseIcon from "../assets/icons/pulse.svg";
import AlienIcon from "../assets/icons/alien.svg";
import GenrerIcon from "../assets/icons/genderIntersex.svg";

import Header from "../components/Header";

import { useParams } from "react-router";
import { getCharacterById } from "../services/characterService";
import { useEffect, useState } from "react";
import { characterDictionary } from "../utils/characterDictionary";

export default function CharacterDetailsPage() {
    const { id } = useParams();

    const [character, setCharacter] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchCharacters = async () => {
            try {
                setLoading(true);
                setError(null);

                const data = await getCharacterById(id);
                console.log(data);
                setCharacter(data);
            } catch (error) {
                setError(error);
            } finally {
                setLoading(false);
            }
        };

        fetchCharacters();
    }, [id]);

    return (
        <div className="min-h-screen flex flex-col border-b-2 border-primary">
            <Header />
            <div className="flex-1 flex px-6 pb-16">
                {/* character */}
                <div className="grow w-[70%] flex items-center">
                    <div className="w-full h-full flex gap-16">
                        <div className="shrink-0 h-full rounded-2xl overflow-hidden">
                            <img className="w-90 h-full  object-cover" src={character?.image} alt="" />
                        </div>

                        <div className="w-full">
                            <div className="flex gap-10 mb-8">
                                <h1 className="text-3xl font-bold">{character?.name}</h1>
                                <img className="w-10 h-10" src={HeartIcon} alt="" />
                            </div>
                            <div className="flex gap-2 mb-13">
                                <img src={PlayIcon} alt="" />
                                <p>
                                    Participa de {character?.episode.length}{" "}
                                    {character?.episode.length > 1 ? "episódios" : "episódio"}
                                </p>
                            </div>
                            <div className="flex gap-6">
                                <div className="flex gap-1">
                                    <img className="w-6 h-6" src={PulseIcon} alt="" />
                                    <p>{character && characterDictionary(character?.status)}</p>
                                </div>
                                <div className="flex gap-1">
                                    <img className="w-6 h-6" src={AlienIcon} alt="" />
                                    <p>{character && characterDictionary(character?.species)}</p>
                                </div>
                                <div className="flex gap-1">
                                    <img className="w-6 h-6" src={GenrerIcon} alt="" />
                                    <p>{character && characterDictionary(character?.gender)}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
