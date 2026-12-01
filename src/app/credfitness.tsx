// import { useRouter } from "expo-router";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { updatePersonalDetailsApi } from "../api/updatePersonalDetailsApi";

const COLORS = {
  navy: "#142957",
  blue: "#3568E8",
  pink: "#EC4899",
  background: "#F5F7FC",
  white: "#FFFFFF",
  text: "#182747",
  muted: "#74809A",
  border: "#E4E8F1",
};

export default function CredFitnessScreen() {
  const router = useRouter();
const params = useLocalSearchParams<{
  mobileNumber?: string | string[];
}>();

const mobileNumber = Array.isArray(params.mobileNumber)
  ? params.mobileNumber[0]
  : params.mobileNumber;

  const [pincode, setPincode] = useState("");
  const [income, setIncome] = useState("");
  const [paymentType, setPaymentType] = useState("");
  const [profession, setProfession] = useState("");
  const [maritalStatus, setMaritalStatus] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("");

  const [loading, setLoading] = useState(false);

// const handleContinue = async () => {
//   if (
//     !/^\d{6}$/.test(pincode) ||
//     !income.trim() ||
//     !Number.isFinite(Number(income)) ||
//     Number(income) <= 0 ||
//     !paymentType ||
//     !profession ||
//     !maritalStatus ||
//     !/^\d{2}-\d{2}-\d{4}$/.test(dob) ||
//     !gender ||
//     !mobileNumber
//   ) {
//     Alert.alert(
//       "Missing or invalid details",
//       "Please complete all fields. Enter a valid 6-digit pincode, monthly income and DOB as DD-MM-YYYY."
//     );
//     return;
//   }

//   // Convert DD-MM-YYYY to YYYY-MM-DD
//   const [day, month, year] = dob.split("-");
//   const formattedDob = `${year}-${month}-${day}`;

//   // Validate actual calendar date
//   const date = new Date(
//     Number(year),
//     Number(month) - 1,
//     Number(day)
//   );

//   if (
//     date.getFullYear() !== Number(year) ||
//     date.getMonth() !== Number(month) - 1 ||
//     date.getDate() !== Number(day)
//   ) {
//     Alert.alert("Invalid DOB", "Please enter a valid date of birth.");
//     return;
//   }

//   // Payment type mapping
//   const paymentTypeValue =
//     paymentType === "Bank Transfer" ? 0 :
//     paymentType === "Check" ? 1 : 2;

//   setLoading(true);

//   let personalDetailsSaved = false;

//   try {
//     // STEP 1: Save personal details
//     await updatePersonalDetailsApi(
//       String(mobileNumber),
//       pincode,
//       Number(income),
//       profession,
//       paymentTypeValue,
//       maritalStatus,
//       formattedDob,
//       gender
//     );

//     personalDetailsSaved = true;

//     console.log("Personal details saved successfully.");

//     // STEP 2: Fetch Experian report and calculate CredFit score
//     const result = await fetchExperianApi(
//       String(mobileNumber)
//     );

//    console.log("FULL API RESPONSE:", JSON.stringify(result, null, 2));

// console.log("SCORE OBJECT:", result?.data?.credFitScore);

// console.log("ACTUAL SCORE:", result?.data?.credFitScore?.credFitScore);

//     // STEP 3: Extract CredFit score
//     const scoreData = result?.data?.credFitScore;

//     if (
//       !scoreData ||
//       scoreData.credFitScore === undefined ||
//       scoreData.credFitScore === null
//     ) {
//       throw new Error(
//         "CredFit score was not received from the backend."
//       );
//     }

//     console.log("Actual CredFit Score:", scoreData.credFitScore);
//     console.log("Score Breakdown:", scoreData.points);

//     // STEP 4: Navigate to Credit Overview with actual score
//     console.log("SENDING SCORE TO CREDIT OVERVIEW:", JSON.stringify(scoreData));
//     router.push({
//       pathname: "/credit-overview",
//       params: {
//         credFitScore: JSON.stringify(scoreData),
//       },
//     });

//   } catch (error: any) {
//     console.error("CredFit journey error:", error);

//     if (personalDetailsSaved) {
//       Alert.alert(
//         "Experian Report Error",
//         error.message ||
//           "Your personal details were saved, but we could not calculate your CredFit score. Please try again."
//       );
//     } else {
//       Alert.alert(
//         "Error",
//         error.message || "Unable to save personal details."
//       );
//     }
//   } finally {
//     setLoading(false);
//   }
// };

const handleContinue = async () => {
  if (
    !/^\d{6}$/.test(pincode) ||
    !income.trim() ||
    !Number.isFinite(Number(income)) ||
    Number(income) <= 0 ||
    !paymentType ||
    !profession ||
    !maritalStatus ||
    !/^\d{2}-\d{2}-\d{4}$/.test(dob) ||
    !gender ||
    !mobileNumber
  ) {
    Alert.alert(
      "Missing or invalid details",
      "Please complete all fields. Enter a valid 6-digit pincode, monthly income and DOB as DD-MM-YYYY."
    );
    return;
  }

  // Convert DD-MM-YYYY to YYYY-MM-DD
  const [day, month, year] = dob.split("-");
  const formattedDob = `${year}-${month}-${day}`;

  // Validate actual calendar date
  const date = new Date(
    Number(year),
    Number(month) - 1,
    Number(day)
  );

  if (
    date.getFullYear() !== Number(year) ||
    date.getMonth() !== Number(month) - 1 ||
    date.getDate() !== Number(day)
  ) {
    Alert.alert("Invalid DOB", "Please enter a valid date of birth.");
    return;
  }

  // Payment type mapping
  const paymentTypeValue =
    paymentType === "Bank Transfer" ? 0 :
    paymentType === "Check" ? 1 : 2;

  setLoading(true);

  try {
    // STEP 1: Save personal details and calculate final CredFit score
    const result = await updatePersonalDetailsApi(
      String(mobileNumber),
      pincode,
      Number(income),
      profession,
      paymentTypeValue,
      maritalStatus,
      formattedDob,
      gender
    );

  console.log("UPDATE PERSONAL DETAILS RESPONSE:", result);
console.log("FINAL SCORE OBJECT:", result?.credFitScore);
    // STEP 2: Extract final CredFit score
    const scoreData = result?.credFitScore;

    if (
      !scoreData ||
      scoreData.credFitScore === undefined ||
      scoreData.credFitScore === null
    ) {
      throw new Error(
        "Final CredFit score was not received from the backend."
      );
    }

    console.log("FINAL CRED FIT SCORE:", scoreData.credFitScore);
    console.log("SCORE PERCENTAGE:", scoreData.scorePercentage);
    console.log("SCORE BREAKDOWN:", scoreData.points);

    // STEP 3: Navigate to Credit Overview
    router.push({
      pathname: "/credit-overview",
      params: {
        credFitScore: JSON.stringify(scoreData),
      },
    });

  } catch (error: any) {
    console.error("CredFit journey error:", error);

    Alert.alert(
      "CredFit Score Error",
      error.message ||
        "Unable to save personal details or calculate your CredFit score. Please try again."
    );
  } finally {
    setLoading(false);
  }
};


  const OptionButton = ({
    label,
    selected,
    onPress,
  }: {
    label: string;
    selected: boolean;
    onPress: () => void;
  }) => (
    <Pressable
      onPress={onPress}
      style={[styles.option, selected && styles.optionSelected]}
    >
      <Text style={[styles.optionText, selected && styles.optionTextSelected]}>
        {label}
      </Text>
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backText}>‹ Back</Text>
        </Pressable>

        <View style={styles.brandRow}>
          <Text style={styles.logo}>
            CRED<Text style={styles.logoPink}>fit</Text>
          </Text>
          <Text style={styles.stepText}>STEP 1 OF 2</Text>
        </View>

        <View style={styles.progressTrack}>
          <View style={styles.progressFill} />
        </View>

        <Text style={styles.heading}>Let's check your{"\n"}CredFitness!</Text>
        <Text style={styles.subtitle}>
          Tell us a little about yourself to help us personalise your credit
          fitness assessment.
        </Text>

        <View style={styles.infoCard}>
          <Text style={styles.infoIcon}>🔒</Text>
          <Text style={styles.infoText}>
            Your information should be handled securely and used only for
            purposes you understand and consent to.
          </Text>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.label}>Pincode</Text>
          <TextInput
            value={pincode}
            onChangeText={(value) =>
              setPincode(value.replace(/\D/g, "").slice(0, 6))
            }
            placeholder="Enter 6-digit pincode"
            placeholderTextColor={COLORS.muted}
            keyboardType="number-pad"
            maxLength={6}
            style={styles.input}
          />

          <Text style={styles.label}>Monthly income</Text>
          <View style={styles.incomeInput}>
            <Text style={styles.rupee}>₹</Text>
            <TextInput
              value={income}
              onChangeText={(value) => setIncome(value.replace(/\D/g, ""))}
              placeholder="Enter monthly income"
              placeholderTextColor={COLORS.muted}
              keyboardType="number-pad"
              style={styles.incomeTextInput}
            />
          </View>

            <Text style={styles.label}>Profession</Text>
          <View style={styles.optionsRow}>
           {["Salaried", "Self-employed", "Business", "Other"].map((item) => (
            <OptionButton
              key={item}
              label={item}
              selected={profession === item}
              onPress={() => setProfession(item)}
              />
             ))}
          </View>

          <Text style={styles.label}>Payment type</Text>
          <Text style={styles.helper}>How do you usually receive income?</Text>
          <View style={styles.optionsRow}>
            {["Bank Transfer", "Check", "Cash"].map((item) => (
              <OptionButton
                key={item}
                label={item}
                selected={paymentType === item}
                onPress={() => setPaymentType(item)}
              />
            ))}
          </View>

          <Text style={styles.label}>Marital status</Text>
          <View style={styles.optionsRow}>
            {["Single", "Married", "Other"].map((item) => (
              <OptionButton
                key={item}
                label={item}
                selected={maritalStatus === item}
                onPress={() => setMaritalStatus(item)}
              />
            ))}
          </View>

          <Text style={styles.label}>Date of birth</Text>
          <TextInput
            value={dob}
            onChangeText={setDob}
            placeholder="DD-MM-YYYY"
            placeholderTextColor={COLORS.muted}
            keyboardType="numbers-and-punctuation"
            maxLength={10}
            style={styles.input}
          />

          <Text style={styles.label}>Gender</Text>
          <View style={styles.optionsRow}>
            {["Male", "Female", "Other", "Prefer not to say"].map((item) => (
              <OptionButton
                key={item}
                label={item}
                selected={gender === item}
                onPress={() => setGender(item)}
              />
            ))}
          </View>

          <Pressable
            style={[styles.continueButton, loading && styles.buttonDisabled]}
            onPress={handleContinue}
            disabled={loading}
          >
            <Text style={styles.continueText}>
              {loading ? "Please wait..." : "Continue →"}
            </Text>
          </Pressable>

          <Text style={styles.footerNote}>
            Please ensure your details are accurate before continuing.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    padding: 20,
    paddingBottom: 35,
  },
  backButton: {
    alignSelf: "flex-start",
    paddingVertical: 8,
    marginBottom: 12,
  },
  backText: {
    color: COLORS.blue,
    fontSize: 15,
    fontWeight: "700",
  },
  brandRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logo: {
    color: COLORS.navy,
    fontSize: 27,
    fontWeight: "900",
    letterSpacing: -1,
  },
  logoPink: {
    color: COLORS.pink,
  },
  stepText: {
    color: COLORS.blue,
    fontSize: 11,
    fontWeight: "800",
  },
  progressTrack: {
    height: 5,
    borderRadius: 5,
    backgroundColor: "#E2E7F3",
    marginTop: 15,
    marginBottom: 26,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    width: "50%",
    backgroundColor: COLORS.pink,
    borderRadius: 5,
  },
  heading: {
    color: COLORS.navy,
    fontSize: 30,
    fontWeight: "900",
    lineHeight: 37,
    letterSpacing: -0.7,
  },
  subtitle: {
    color: COLORS.muted,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 10,
    marginBottom: 20,
  },
  infoCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    backgroundColor: "#EDF3FF",
    borderRadius: 13,
    padding: 13,
    marginBottom: 20,
  },
  infoIcon: {
    fontSize: 19,
  },
  infoText: {
    flex: 1,
    color: COLORS.navy,
    fontSize: 11,
    lineHeight: 17,
  },
  formCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  label: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: "800",
    marginBottom: 9,
    marginTop: 14,
  },
  helper: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: -3,
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: "#FAFBFE",
    borderRadius: 11,
    paddingHorizontal: 13,
    paddingVertical: 13,
    fontSize: 14,
    color: COLORS.text,
  },
  incomeInput: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: "#FAFBFE",
    borderRadius: 11,
    paddingLeft: 13,
  },
  rupee: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: "800",
  },
  incomeTextInput: {
    flex: 1,
    paddingHorizontal: 10,
    paddingVertical: 13,
    fontSize: 14,
    color: COLORS.text,
  },
  optionsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  option: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 11,
    backgroundColor: "#FAFBFE",
  },
  optionSelected: {
    borderColor: COLORS.pink,
    backgroundColor: "#FCE7F3",
  },
  optionText: {
    color: COLORS.muted,
    fontSize: 11,
    fontWeight: "600",
  },
  optionTextSelected: {
    color: COLORS.pink,
    fontWeight: "800",
  },
  continueButton: {
    backgroundColor: COLORS.blue,
    borderRadius: 13,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 27,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  continueText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: "800",
  },
  footerNote: {
    color: COLORS.muted,
    fontSize: 10,
    lineHeight: 15,
    textAlign: "center",
    marginTop: 13,
  },
});
