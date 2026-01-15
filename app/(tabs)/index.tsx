import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Phan tieu de phia tren*/}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Đăng nhập</Text>
      </View>
      
      {/* Phan duong ke phan cach */}
      <View style={styles.divider} />

      <View style={styles.body}>
        {/* Tieu de nhap*/}
        <Text style={styles.label}>Nhập số điện thoại</Text>
        
        {/* Mo ta chi tiet */}
        <Text style={styles.description}>
          Dùng số điện thoại để đăng nhập hoặc đăng ký tài khoản tại OneHousing Pro
        </Text>

        {/* O nhap lieu (TextInput) */}
        <TextInput 
          style={styles.input}
          placeholder="Nhập số điện thoại của bạn"
          placeholderTextColor="#bdbdbd"
          keyboardType="phone-pad"  
        />

        {/* Nut tiep tuc */}
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Tiếp tục</Text>
        </TouchableOpacity>
      </View>

      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

// Phan Style
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 50, // Tranh tai tho
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
  },
  divider: {
    height: 1,
    backgroundColor: '#e0e0e0', 
    width: '100%',
  },
  body: {
    padding: 20,
  },
  label: {
    fontSize: 18,
    marginBottom: 10,
    color: '#000',
  },
  description: {
    fontSize: 14,
    color: '#666', 
    marginBottom: 30,
    lineHeight: 20,
  },
  input: {
    height: 50,
    fontSize: 16,
    borderBottomWidth: 1, 
    borderBottomColor: '#ccc',
    marginBottom: 40,
  },
  button: {
    backgroundColor: '#f5f5f5', 
    paddingVertical: 15,
    borderRadius: 5,
    alignItems: 'center',
  },
  buttonText: {
    color: '#bdbdbd', 
    fontSize: 16,
    fontWeight: '600',
  },
});