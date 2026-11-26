
import Exercicio2A from "@/components/2A";
import Exercicio2B from "@/components/2B";
import { useState } from "react";
import { Keyboard, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

const EXERCICIOS = [
    { nome: 'Exercício 2A', Componente: Exercicio2A },
    { nome: 'Exercício 2B', Componente: Exercicio2B }
];

export default function Exercicios() {
    const [indice, setIndice] = useState(0);
    const { nome, Componente } = EXERCICIOS[indice];

    return (
        <View style={styles.tela}>
            <View>
                <Text style={styles.titulo}>Exercícios</Text>
                <Text style={styles.dica}>Deslize o menu e selecione um exercício.</Text>

                <ScrollView
                    horizontal
                    style={styles.menu}
                    contentContainerStyle={styles.opcoes}>
                    {EXERCICIOS.map((exercicio, posicao) => (
                        <Pressable
                            key={exercicio.nome}
                            style={[styles.opcao, posicao === indice && styles.ativa]}
                            onPress={() => {
                                Keyboard.dismiss();
                                setIndice(posicao);
                            }}
                        >
                            <Text style={posicao === indice ? styles.textoAtivo : styles.textoOpcao}>
                                {exercicio.nome}
                            </Text>
                        </Pressable>
                    ))}
                </ScrollView>
            </View>

            <View style={styles.exercicio}>
                <Componente key={nome} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    tela: {
        flex: 1,
        backgroundColor: '#f8fafc'
    },
    titulo: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#172554',
        paddingHorizontal: 16,
        paddingTop: 12
    },
    dica: {
        paddingHorizontal: 16,
        paddingTop: 6,
        color: '#334155'
    },
    menu: {
        height: 64,
        flexGrow: 0
    },
    opcoes: {
        alignItems: 'center',
        paddingHorizontal: 12
    },
    opcao: {
        borderRadius: 8,
        padding: 12,
        marginRight: 8,
        backgroundColor: '#e2e8f0'
    },
    ativa: {
        backgroundColor: '#1d4ed8'
    },
    textoAtivo: {
        color: '#fff',
        fontWeight: 'bold'
    },
    textoOpcao: {
        color: '#172554'
    },
    exercicio: {
        flex: 1,
        borderTopWidth: 1,
        borderTopColor: '#cbd5e1'
    },
});
