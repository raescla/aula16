import { useState } from 'react';
import { KeyboardAvoidingView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export function Formulario({lista, setLista}) {
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [telefone, setTelefone] = useState('');

    const [submitted, setSubmitted] = useState(false);

    const canSubmit = Boolean(nome && email && telefone); // inserir um valor booleano, !! dupla negação para mudar o tipo primitivo dele (poderia usar o Boolean)

    function submitForm(nome, email, telefone) {
        // if (submitted === true) return null;
        if (email.includes("@") === false) return null;

        if (nome.length < 3) return null;

        const formulario = {
            nome: nome,
            email: email,
            telefone: telefone
        };

        setLista([...lista, formulario]);
        setNome("");
        setEmail("");
        setTelefone("");
        setSubmitted(true);
    }
    return (
        <View style={styles.container}>
            <View style={styles.badge}>
                <Text style={styles.badgeTexto}>Formulário</Text>
            </View>

            <View style={styles.header}>
                <Text style={styles.title}>Entre em contato</Text>
                <Text style={styles.subtitle}>Preencha os campos abaixo com as informações</Text>
            </View>

            <KeyboardAvoidingView behavior="padding">

                <View style={styles.card}>
                    <View style={styles.grupo}>
                        <Text style={styles.label}> Nome Completo</Text>
                        <TextInput style={styles.input}
                            value={nome}
                            onChangeText={(texto) => setNome(texto)}
                            placeholder="Digite seu nome"
                            keyboardType='name'
                        />
                    </View>



                    <View style={styles.grupo}>
                        <Text style={styles.label}>E-mail</Text>
                        <TextInput style={styles.input}
                            value={email}
                            onChangeText={(texto) => setEmail(texto)}
                            placeholder="Digite seu e-mail"
                            keyboardType='email-address'
                        />
                    </View>

                    <View style={styles.grupo}>
                        <Text style={styles.label}>Telefone</Text>
                        <TextInput style={styles.input}
                            value={telefone}
                            onChangeText={(texto) => setTelefone(texto)}
                            placeholder="Digite seu telefone"
                            keyboardType='number-pad' // definição do teclado
                        />
                    </View>

                    <TouchableOpacity
                        // disabled={!canSubmit}
                        style={{
                            marginTop: 8,
                            backgroundColor: submitted ? '#4a9763' : '#111827',
                            borderRadius: 16,
                            paddingVertical: 16,
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}

                        onPress={() => submitForm(nome, email, telefone)}>
                        <Text style={styles.buttonText}>{submitted ? "Informações Salvas!" : (canSubmit ? "Enviar" : "Preencha as informações")}</Text>
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>

        </View>

    )
}

const styles = StyleSheet.create({
    flex: {
    },
    container: {
        paddingHorizontal: 20,
        paddingTop: 24,
        paddingBottom: 32,
        justifyContent: 'center',
        flex: 1, // ocupar todo o espaço e muda o centro
        backgroundColor: '#F7F8FA'
    },
    header: {
        marginBottom: 24,
    },
    badge: {
        alignSelf: 'flex-start',
        backgroundColor: '#E8EEF9',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 999,
        marginBottom: 14,
    },
    badgeTexto: {
        color: '#3B82F6',
        fontSize: 12,
        fontWeight: '700',
    },
    title: {
        fontSize: 30,
        fontWeight: '700',
        color: '#111827',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 15,
        color: '#6B7280',
        lineHeight: 22,
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 8,
        },
        shadowOpacity: 0.06,
        shadowRadius: 18,
        elevation: 4,
    },
    grupo: {
        marginBottom: 18,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#374151',
        marginBottom: 8,
    },
    input: {
        width: '100%',
        backgroundColor: '#F9FAFB',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 16,
        paddingHorizontal: 16,
        paddingVertical: 14,
        fontSize: 15,
        color: '#111827',
    },
    button: {

    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '700',
    },
});