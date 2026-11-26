//crie uma tela que comce com 5 vagas disponiveis e tenha uma botao reservar vaga.
//cada toque deve diminiuir o numero de vagas em uma unidade. ao chegar a zero, desabliite o botao e mostre "Turma lotada".

import { useState } from "react";
import { Button, Text, View } from "react-native";

export default function App() {

    const [vagas, setVagas] = useState<number>(5);

    return (
        <View>
            <Text>Vagas disponíveis: {vagas}</Text>

            <Button
                title="Reservar vaga"
                onPress={() => setVagas(vagas - 1)}
                disabled={vagas === 0}
            />

            {vagas === 0 && (
                <Text>Turma lotada</Text>
            )}
        </View>
    );
}


