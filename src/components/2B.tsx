//crie dois campos, senha e confierme a senha, como os caracteres ocultos. Enquanto o segundo campo estiver, a tela deve exbir
// apenas os campos. assim que o usuario preencher a confirmacao, mostre Äs senhas coincidem" ou "As senhas são diferentes",
//atualizando a mensagem sempre que qualquer um dos campos mudar.

import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

export default function Exercicio() {
    const [senha, setSenha] = useState<string>('');
    const [confirmaSenha, setConfirmaSenha] = useState<string>('');

    return (
        <View style={styles.container}>
            <Text>Senha</Text>
            <TextInput
                value={senha}
                onChangeText={setSenha}
                secureTextEntry={true}
                style={styles.campo_texto}
            />

            <Text>Confirme a senha</Text>
            <TextInput
                value={confirmaSenha}
                onChangeText={setConfirmaSenha}
                secureTextEntry={true}
                style={styles.campo_texto}
            />

            {
                confirmaSenha !== '' && (
                    senha === confirmaSenha ?
                        <Text>As senhas coincidem</Text>
                        :
                        <Text>As senhas são diferentes</Text>
                )
            }
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1
    },
    campo_texto: {
        borderWidth: 2,
        borderRadius: 5,
        margin: 5
    }
});