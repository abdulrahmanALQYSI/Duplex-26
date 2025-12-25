/**
 * Duplex26 Cipher - C++ Implementation for WebAssembly
 * Combines Caesar and Vigenère ciphers for enhanced security
 *
 * @authors Mira Nizar Mohammad Saleh
 *          Abdulrahman Hisham Alqaysi (https://github.com/abdulrahmanALQYSI)
 * @project Duplex26 - Educational Cryptography Project
 *
 * Compile with Emscripten:
 * emcc duplex26.cpp -o duplex26.js -s WASM=1 -s EXPORTED_FUNCTIONS='["_encrypt", "_decrypt", "_malloc", "_free"]' -s EXPORTED_RUNTIME_METHODS='["UTF8ToString", "stringToUTF8", "lengthBytesUTF8"]'
 */

#include <cstring>
#include <cctype>

extern "C" {

const int ALPHABET_SIZE = 26;

/**
 * Caesar Cipher - shifts each letter by a fixed amount
 */
void caesarEncrypt(const char* input, char* output, int shift) {
    int normalizedShift = ((shift % ALPHABET_SIZE) + ALPHABET_SIZE) % ALPHABET_SIZE;
    int len = strlen(input);

    for (int i = 0; i < len; i++) {
        char c = input[i];
        if (c >= 'A' && c <= 'Z') {
            output[i] = ((c - 'A' + normalizedShift) % ALPHABET_SIZE) + 'A';
        } else if (c >= 'a' && c <= 'z') {
            output[i] = ((c - 'a' + normalizedShift) % ALPHABET_SIZE) + 'a';
        } else {
            output[i] = c;
        }
    }
    output[len] = '\0';
}

void caesarDecrypt(const char* input, char* output, int shift) {
    caesarEncrypt(input, output, -shift);
}

/**
 * Vigenère Cipher - uses a keyword to shift each letter differently
 */
void vigenereEncrypt(const char* input, char* output, const char* key) {
    int inputLen = strlen(input);
    int keyLen = strlen(key);

    // Normalize key to uppercase
    char normalizedKey[256];
    int normalizedKeyLen = 0;
    for (int i = 0; i < keyLen && normalizedKeyLen < 255; i++) {
        if (isalpha(key[i])) {
            normalizedKey[normalizedKeyLen++] = toupper(key[i]);
        }
    }
    normalizedKey[normalizedKeyLen] = '\0';

    if (normalizedKeyLen == 0) {
        strcpy(output, input);
        return;
    }

    int keyIndex = 0;
    for (int i = 0; i < inputLen; i++) {
        char c = input[i];
        if (c >= 'A' && c <= 'Z') {
            int shift = normalizedKey[keyIndex % normalizedKeyLen] - 'A';
            output[i] = ((c - 'A' + shift) % ALPHABET_SIZE) + 'A';
            keyIndex++;
        } else if (c >= 'a' && c <= 'z') {
            int shift = normalizedKey[keyIndex % normalizedKeyLen] - 'A';
            output[i] = ((c - 'a' + shift) % ALPHABET_SIZE) + 'a';
            keyIndex++;
        } else {
            output[i] = c;
        }
    }
    output[inputLen] = '\0';
}

void vigenereDecrypt(const char* input, char* output, const char* key) {
    int inputLen = strlen(input);
    int keyLen = strlen(key);

    // Normalize key to uppercase
    char normalizedKey[256];
    int normalizedKeyLen = 0;
    for (int i = 0; i < keyLen && normalizedKeyLen < 255; i++) {
        if (isalpha(key[i])) {
            normalizedKey[normalizedKeyLen++] = toupper(key[i]);
        }
    }
    normalizedKey[normalizedKeyLen] = '\0';

    if (normalizedKeyLen == 0) {
        strcpy(output, input);
        return;
    }

    int keyIndex = 0;
    for (int i = 0; i < inputLen; i++) {
        char c = input[i];
        if (c >= 'A' && c <= 'Z') {
            int shift = normalizedKey[keyIndex % normalizedKeyLen] - 'A';
            output[i] = ((c - 'A' - shift + ALPHABET_SIZE) % ALPHABET_SIZE) + 'A';
            keyIndex++;
        } else if (c >= 'a' && c <= 'z') {
            int shift = normalizedKey[keyIndex % normalizedKeyLen] - 'A';
            output[i] = ((c - 'a' - shift + ALPHABET_SIZE) % ALPHABET_SIZE) + 'a';
            keyIndex++;
        } else {
            output[i] = c;
        }
    }
    output[inputLen] = '\0';
}

/**
 * Duplex26 Encrypt - combines Caesar and Vigenère
 * Returns a pointer to the result (caller must free)
 */
char* encrypt(const char* plaintext, int caesarShift, const char* vigenereKey) {
    int len = strlen(plaintext);
    char* temp = new char[len + 1];
    char* result = new char[len + 1];

    // First apply Caesar cipher
    caesarEncrypt(plaintext, temp, caesarShift);
    // Then apply Vigenère cipher
    vigenereEncrypt(temp, result, vigenereKey);

    delete[] temp;
    return result;
}

/**
 * Duplex26 Decrypt - reverses the combined encryption
 * Returns a pointer to the result (caller must free)
 */
char* decrypt(const char* ciphertext, int caesarShift, const char* vigenereKey) {
    int len = strlen(ciphertext);
    char* temp = new char[len + 1];
    char* result = new char[len + 1];

    // First reverse Vigenère cipher
    vigenereDecrypt(ciphertext, temp, vigenereKey);
    // Then reverse Caesar cipher
    caesarDecrypt(temp, result, caesarShift);

    delete[] temp;
    return result;
}

} // extern "C"
