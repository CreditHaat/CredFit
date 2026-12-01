import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { fetchExperianApi } from "../api/bureauApi";
import { saveConsentApi } from "../api/consentApi";
import { updateProfileApi } from "../api/profileApi";

export default function SignupScreen() {
  const router = useRouter();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  // const [mobile, setMobile] = useState("");
  const [pan, setPan] = useState("");
  const [email, setEmail] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const { mobileNumber } = useLocalSearchParams<{
  mobileNumber: string;
}>();
const [consentGranted, setConsentGranted] = useState(false);

  // const handleSubmit = () => {
  //   if (!firstName.trim() || !lastName.trim()) {
  //     Alert.alert("Missing details", "Enter your first and last name.");
  //     return;
  //   }

  //   // if (!/^[6-9]\d{9}$/.test(mobile)) {
  //   //   Alert.alert(
  //   //     "Invalid mobile number",
  //   //     "Enter a valid 10-digit mobile number.",
  //   //   );
  //   //   return;
  //   // }

  //   if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(pan)) {
  //     Alert.alert("Invalid PAN", "Enter a valid PAN, e.g. ABCDE1234F.");
  //     return;
  //   }

  //   if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  //     Alert.alert("Invalid email", "Enter a valid email address.");
  //     return;
  //   }

  //   router.replace("/cred-fitness");
  // };
const handleSubmit = async () => {
  if (!firstName.trim() || !lastName.trim()) {
    Alert.alert("Missing details", "Enter your first and last name.");
    return;
  }

  if (!mobileNumber) {
    Alert.alert("Error", "Verified mobile number is missing. Please login again.");
    return;
  }

  if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(pan.trim().toUpperCase())) {
    Alert.alert("Invalid PAN", "Enter a valid PAN, e.g. ABCDE1234F.");
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    Alert.alert("Invalid email", "Enter a valid email address.");
    return;
  }

  if (!consentGranted) {
    Alert.alert("Consent required", "Please agree to bureau access.");
    return;
  }

  try {
    setIsSaving(true);

    // 1. Update profile
    await updateProfileApi(
      mobileNumber,
      firstName.trim(),
      lastName.trim(),
      pan.trim().toUpperCase(),
      email.trim()
    );

    // 2. Save bureau consent
    await saveConsentApi(mobileNumber);

    // 3. Fetch Experian report
    // await fetchExperianApi(
    //   mobileNumber,
    //   firstName.trim(),
    //   lastName.trim(),
    //   pan.trim().toUpperCase(),
    //   email.trim()
    // );

    // // 4. Navigate
    // router.replace("/cred-fitness");
    // 3. Fetch Experian report
const experianResult = await fetchExperianApi(
  mobileNumber,
  firstName.trim(),
  lastName.trim(),
  pan.trim().toUpperCase(),
  email.trim()
);

// Extract Experian summary
const experianSummary = experianResult.data.experianSummary;

// 4. Navigate to HomeScreen with actual data
router.replace({
  pathname: "/cred-fitness",
  params: {
    mobileNumber: mobileNumber,
    experianSummary: JSON.stringify(experianSummary),
  },
});

  } catch (error: any) {
    Alert.alert(
      "Error",
      error.message || "Unable to complete signup."
    );
  } finally {
    setIsSaving(false);
  }
};

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Stack.Screen options={{ headerShown: false }} />

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </Pressable>

        <Text style={styles.logo}>
          CRED<Text style={styles.logoPink}>fit</Text>
        </Text>

        <Text style={styles.heading}>
          Create your{"\n"}
          <Text style={styles.pink}>CredFit account.</Text>
        </Text>

        <Text style={styles.subtitle}>
          Start your journey toward better credit health and smarter financial
          decisions.
        </Text>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Your details</Text>

          <Text style={styles.label}>First Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter first name"
            placeholderTextColor="#9CA3AF"
            value={firstName}
            onChangeText={setFirstName}
            autoCapitalize="words"
            maxLength={50}
          />

          <Text style={styles.label}>Last Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter last name"
            placeholderTextColor="#9CA3AF"
            value={lastName}
            onChangeText={setLastName}
            autoCapitalize="words"
            maxLength={50}
          />

          {/* <Text style={styles.label}>Mobile Number</Text>
          <View style={styles.mobileRow}>
            <Text style={styles.countryCode}>+91</Text>
            <TextInput
              style={styles.mobileInput}
              placeholder="10-digit mobile number"
              placeholderTextColor="#9CA3AF"
              keyboardType="phone-pad"
              maxLength={10}
              value={mobile}
              onChangeText={(value) => setMobile(value.replace(/\D/g, ""))}
            />
          </View> */}

          <Text style={styles.label}>PAN Number</Text>
          <TextInput
            style={styles.input}
            placeholder="ABCDE1234F"
            placeholderTextColor="#9CA3AF"
            autoCapitalize="characters"
            autoCorrect={false}
            maxLength={10}
            value={pan}
            onChangeText={(value) => setPan(value.toUpperCase())}
          />

          <Text style={styles.label}>Email Address</Text>
          <TextInput
            style={styles.input}
            placeholder="you@example.com"
            placeholderTextColor="#9CA3AF"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            value={email}
            onChangeText={setEmail}
          />

          {/* <Pressable style={styles.primaryButton} onPress={handleSubmit}>
            <Text style={styles.primaryButtonText}>Submit →</Text>
          </Pressable> */}
          <Pressable
  style={styles.consentRow}
  onPress={() => setConsentGranted(!consentGranted)}
>
  <View
    style={[
      styles.checkbox,
      consentGranted && styles.checkboxSelected,
    ]}
  >
    {consentGranted && (
      <Text style={styles.checkmark}>✓</Text>
    )}
  </View>

  <Text style={styles.consentText}>
    I authorize CredFit to access my credit information from Experian
    to retrieve my credit report and score, subject to the applicable
    consent terms and privacy notice.
  </Text>
</Pressable>
          <Pressable
            style={styles.primaryButton}
            onPress={handleSubmit}
            disabled={isSaving}
          >
          <Text style={styles.primaryButtonText}>
          {isSaving ? "Saving..." : "Submit →"}
          </Text>
          </Pressable>
        </View>

        <Text style={styles.privacy}>
          Your financial information should be protected and handled according
          to your privacy notice.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FC",
  },
  content: {
    padding: 22,
    paddingTop: 35,
    paddingBottom: 35,
  },
  backButton: {
    alignSelf: "flex-start",
    paddingVertical: 8,
    marginBottom: 16,
  },
  backText: {
    color: "#2563EB",
    fontSize: 15,
    fontWeight: "700",
  },
  logo: {
    fontSize: 29,
    fontWeight: "900",
    color: "#172033",
    marginBottom: 24,
  },
  logoPink: {
    color: "#EC4899",
  },
  heading: {
    fontSize: 32,
    lineHeight: 39,
    fontWeight: "900",
    color: "#172033",
  },
  pink: {
    color: "#EC4899",
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 22,
    color: "#737B8C",
    marginTop: 10,
    marginBottom: 22,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 20,
    borderWidth: 1,
    borderColor: "#EEF0F5",
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#172033",
    marginBottom: 8,
  },
  label: {
    color: "#172033",
    fontSize: 13,
    fontWeight: "700",
    marginTop: 16,
    marginBottom: 8,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: "#E2E6EF",
    borderRadius: 12,
    paddingHorizontal: 14,
    color: "#172033",
    backgroundColor: "#FFFFFF",
    fontSize: 14,
  },
  mobileRow: {
    height: 50,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2E6EF",
    borderRadius: 12,
    paddingHorizontal: 14,
  },
  countryCode: {
    color: "#172033",
    fontSize: 14,
    fontWeight: "700",
    paddingRight: 12,
    borderRightWidth: 1,
    borderRightColor: "#E2E6EF",
  },
  mobileInput: {
    flex: 1,
    paddingLeft: 12,
    color: "#172033",
    fontSize: 14,
  },
  primaryButton: {
    height: 54,
    backgroundColor: "#2563EB",
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 25,
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },
  privacy: {
    fontSize: 11,
    lineHeight: 17,
    color: "#9299A7",
    textAlign: "center",
    marginTop: 20,
  },
  consentRow: {
  flexDirection: "row",
  alignItems: "flex-start",
  marginTop: 22,
},
checkbox: {
  width: 22,
  height: 22,
  borderWidth: 1.5,
  borderColor: "#9CA3AF",
  borderRadius: 5,
  marginRight: 10,
  justifyContent: "center",
  alignItems: "center",
},
checkboxSelected: {
  backgroundColor: "#2563EB",
  borderColor: "#2563EB",
},
checkmark: {
  color: "#FFFFFF",
  fontWeight: "900",
},
consentText: {
  flex: 1,
  fontSize: 12,
  lineHeight: 19,
  color: "#4B5563",
},
});
