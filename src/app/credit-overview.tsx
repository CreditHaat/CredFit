// import { useRouter } from "expo-router";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Svg, { Circle } from "react-native-svg";

const C = {
  navy: "#142957",
  blue: "#3568E8",
  pink: "#EC4899",
  orange: "#F59E0B",
  background: "#F5F7FC",
  white: "#FFFFFF",
  muted: "#73809B",
  green: "#15956B",
  palePink: "#FCE7F3",
};

export default function CreditOverviewScreen() {
  const router = useRouter();
const { credFitScore } = useLocalSearchParams<{
  credFitScore?: string | string[];
}>();

let scoreData = null;

try {
  const scoreParam = Array.isArray(credFitScore)
    ? credFitScore[0]
    : credFitScore;

  scoreData = scoreParam ? JSON.parse(scoreParam) : null;
} catch (error) {
  console.error("Invalid CredFit score data:", error);
}

const actualScore = scoreData?.credFitScore ?? null;
const scoreOutOf = scoreData?.scoreOutOf ?? 800;
const scoreBreakdown = scoreData?.points ?? {};

const calculatedPercentage =
  actualScore !== null && Number(scoreOutOf) > 0
    ? (Number(actualScore) / Number(scoreOutOf)) * 100
    : 0;

const scorePercentage = Math.min(
  100,
  Math.max(
    0,
    Number(scoreData?.scorePercentage ?? calculatedPercentage) || 0
  )
);
console.log("RECEIVED SCORE PARAM:", credFitScore);
console.log("PARSED SCORE DATA:", scoreData);
console.log("DISPLAY SCORE:", actualScore);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>WELCOME TO CREDFIT</Text>
            <Text style={styles.heading}>Your Credit Overview</Text>
            <Text style={styles.subtitle}>
              Understand your credit. Plan your next move.
            </Text>
          </View>

          <Pressable
            style={styles.avatar}
            onPress={() => router.push("/login")}
          >
            <Text style={styles.avatarText}>R</Text>
          </Pressable>

          {/* <View style={styles.logo}>
            <Text style={styles.logoText}>CF</Text>
          </View> */}
        </View>

        {/* <View style={styles.demoBanner}>
          <Text style={styles.demoText}>
            DEMO DATA · Not your actual credit score
          </Text>
        </View> */}

        {/* 1. Credit score overview */}
        {/* <View style={styles.card}>
          <Text style={styles.sectionTitle}>Your Credit Overview</Text>

          <View style={styles.scoreRow}>
            <View style={styles.scoreCircle}>
              <View style={styles.scoreInner}>
                <Text style={styles.scoreNumber}>680</Text>
                <Text style={styles.scoreMax}>out of 795</Text>
              </View>
            </View>

            <View style={styles.scoreDetails}>
              <Text style={styles.attention}>Needs attention</Text>
              <Text style={styles.bodyText}>
                Review your credit habits and identify areas that may need
                improvement.
              </Text>
              <View style={styles.pill}>
                <Text style={styles.pillText}>Demo score</Text>
              </View>
            </View>
          </View>

          <Text style={styles.note}>
            Your actual score depends on verified credit data and the relevant
            credit bureau's scoring model.
          </Text>
        </View> */}
        <View style={styles.card}>
  <Text style={styles.sectionTitle}>Your Credit Overview</Text>

  {actualScore !== null ? (
    <>
      <View style={styles.scoreRow}>
        {/* <View style={styles.scoreCircle}>
          <View style={styles.scoreInner}>
            <Text style={styles.scoreNumber}>
              {actualScore}
            </Text>

            <Text style={styles.scoreMax}>
              out of {scoreOutOf}
            </Text>
          </View>
        </View> */}
      <View style={styles.scoreCircle}>
  <Svg
    width={126}
    height={126}
    viewBox="0 0 126 126"
    style={{ position: "absolute" }}
  >
    {/* Background circle */}
    <Circle
      cx="63"
      cy="63"
      r="53"
      stroke="#DCE5F7"
      strokeWidth="10"
      fill="none"
    />

    {/* Percentage-based blue progress */}
   <Circle
  cx="63"
  cy="63"
  r="53"
  stroke={C.blue}
  strokeWidth="10"
  fill="none"
  strokeLinecap="round"
  strokeDasharray={2 * Math.PI * 53}
  strokeDashoffset={
    2 * Math.PI * 53 * (1 - scorePercentage / 100)
  }
  transform="rotate(-90 63 63)"
/>
  </Svg>

  <View style={styles.scoreInner}>
    <Text style={styles.scoreNumber}>
      {actualScore}
    </Text>

    <Text style={styles.scoreMax}>
      out of {scoreOutOf}
    </Text>

    <Text style={{ fontSize: 10, color: C.muted, marginTop: 3 }}>
      {scorePercentage.toFixed(2)}%
    </Text>
  </View>
</View>

        <View style={styles.scoreDetails}>
          <Text style={styles.attention}>
            Your CredFit Score
          </Text>

          <Text style={styles.bodyText}>
            This score is calculated using your Experian credit report
            and the personal details you provided.
          </Text>

          <View style={styles.pill}>
            <Text style={styles.pillText}>
              Actual CredFit Score
            </Text>
          </View>
        </View>
      </View>

      <Text style={styles.note}>
        Your CredFit score is calculated out of {scoreOutOf}
        using the CredFit scoring model.
      </Text>
    </>
  ) : (
    <Text style={styles.bodyText}>
      Your CredFit score is not available yet. Please complete
      your profile and credit report verification.
    </Text>
  )}
</View>
{/* new added */}
{/* CredFit Score Breakdown */}
{/* {actualScore !== null && (
  <View style={styles.card}>
    <Text style={styles.sectionTitle}>
      Your CredFit Score Breakdown
    </Text>

    {Object.entries(scoreBreakdown).map(([key, value]) => (
      <View style={styles.listItem} key={key}>
        <View style={styles.itemContent}>
          <Text style={styles.itemTitle}>
            {key
              .replace(/([A-Z])/g, " $1")
              .replace(/^./, (str) => str.toUpperCase())}
          </Text>
        </View>

        <Text style={styles.review}>
          {String(value)} points
        </Text>
      </View>
    ))}
  </View>
)} */}
{/* //end */}

        {/* 2. Credit health */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Credit Health Check</Text>

          <View style={styles.listItem}>
            <View style={[styles.dot, { backgroundColor: C.blue }]} />
            <View style={styles.itemContent}>
              <Text style={styles.itemTitle}>Payment history</Text>
              <Text style={styles.bodyText}>
                Check whether payments are made on time.
              </Text>
            </View>
            <Text style={styles.review}>Review</Text>
          </View>

          <View style={styles.listItem}>
            <View style={[styles.dot, { backgroundColor: C.orange }]} />
            <View style={styles.itemContent}>
              <Text style={styles.itemTitle}>Credit utilization</Text>
              <Text style={styles.bodyText}>
                Compare card balances with credit limits.
              </Text>
            </View>
            <Text style={styles.review}>Check</Text>
          </View>

          <View style={styles.listItem}>
            <View style={[styles.dot, { backgroundColor: C.pink }]} />
            <View style={styles.itemContent}>
              <Text style={styles.itemTitle}>Credit report</Text>
              <Text style={styles.bodyText}>
                Look for errors or unfamiliar accounts.
              </Text>
            </View>
            <Text style={styles.review}>Review</Text>
          </View>
        </View>

        {/* 3. Debt optimization */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Debt Optimization</Text>
          <Text style={styles.bodyText}>
            Explore ways to organize your debt and plan repayments.
          </Text>

          <Pressable
            style={styles.actionRow}
            onPress={() => router.push("/debt-planner" as never)}
          >
            <View style={styles.actionIcon}>
              <Text style={styles.iconText}>₹</Text>
            </View>
            <View style={styles.itemContent}>
              <Text style={styles.itemTitle}>Debt repayment planner</Text>
              <Text style={styles.bodyText}>Compare repayment strategies.</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </Pressable>

          <View style={styles.actionRow}>
            <View style={[styles.actionIcon, { backgroundColor: "#FCE7F3" }]}>
              <Text style={[styles.iconText, { color: C.pink }]}>%</Text>
            </View>
            <View style={styles.itemContent}>
              <Text style={styles.itemTitle}>Monthly obligations</Text>
              <Text style={styles.bodyText}>
                Understand your EMI and loan commitments.
              </Text>
            </View>
          </View>
        </View>

        {/* 4. Personalized action plan */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Your Action Plan</Text>
          <Text style={styles.bodyText}>
            Start with these general credit-health habits.
          </Text>

          {[
            "Pay bills by their due dates",
            "Review your credit report for errors",
            "Monitor credit card utilization",
            "Avoid unnecessary credit applications",
          ].map((item, index) => (
            <View style={styles.planRow} key={item}>
              <View style={styles.planNumber}>
                <Text style={styles.planNumberText}>{index + 1}</Text>
              </View>
              <Text style={styles.planText}>{item}</Text>
            </View>
          ))}
        </View>

        {/* 5. Financial learning */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Learn & Improve</Text>
          <Text style={styles.bodyText}>
            Build your financial knowledge with simple lessons.
          </Text>

          <View style={styles.learningCard}>
            <Text style={styles.learningTitle}>Credit scores explained</Text>
            <Text style={styles.bodyText}>
              Understand the factors that can affect your credit score.
            </Text>
          </View>

          <View style={styles.learningCard}>
            <Text style={styles.learningTitle}>Managing debt wisely</Text>
            <Text style={styles.bodyText}>
              Learn about repayment approaches and borrowing costs.
            </Text>
          </View>
        </View>

        {/* 6. Privacy */}
        <View style={styles.privacyCard}>
          <Text style={styles.privacyTitle}>Your data. Your control.</Text>
          <Text style={styles.privacyText}>
            CredFit is designed to help you understand your finances. Review how
            your information is used and manage your consent.
          </Text>
        </View>

        <Pressable style={styles.button} 
        // onPress={() => router.back()}
        //  onPress={() => router.push("/cred-fitness")}
         >
          <Text style={styles.buttonText}>Back to profile form</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: C.background,
  },
  container: {
    padding: 18,
    paddingBottom: 35,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 18,
  },
  greeting: {
    color: C.pink,
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.2,
    marginBottom: 6,
  },
  heading: {
    color: C.navy,
    fontSize: 23,
    fontWeight: "800",
  },
  subtitle: {
    color: C.muted,
    fontSize: 13,
    marginTop: 5,
  },
  logo: {
    width: 50,
    height: 50,
    borderRadius: 17,
    backgroundColor: C.navy,
    alignItems: "center",
    justifyContent: "center",
    borderBottomWidth: 4,
    borderBottomColor: C.pink,
  },
  logoText: {
    color: C.white,
    fontSize: 17,
    fontWeight: "900",
  },
  demoBanner: {
    backgroundColor: "#FFF3DF",
    padding: 10,
    borderRadius: 10,
    marginBottom: 14,
  },
  demoText: {
    color: "#995D00",
    fontSize: 11,
    fontWeight: "700",
    textAlign: "center",
  },
  card: {
    backgroundColor: C.white,
    borderRadius: 18,
    padding: 17,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#E9EDF5",
  },
  sectionTitle: {
    color: C.navy,
    fontSize: 17,
    fontWeight: "800",
    marginBottom: 15,
  },
  scoreRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  // scoreCircle: {
  //   width: 126,
  //   height: 126,
  //   borderRadius: 63,
  //   borderWidth: 10,
  //   borderColor: C.blue,
  //   alignItems: "center",
  //   justifyContent: "center",
  //   backgroundColor: "#EEF3FF",
  // },
  scoreCircle: {
  width: 126,
  height: 126,
  borderRadius: 63,
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "#EEF3FF",
  position: "relative",
},
  scoreInner: {
    alignItems: "center",
  },
  scoreNumber: {
    fontSize: 29,
    color: C.navy,
    fontWeight: "900",
  },
  scoreMax: {
    fontSize: 11,
    color: C.muted,
  },
  scoreDetails: {
    flex: 1,
  },
  attention: {
    fontSize: 16,
    fontWeight: "800",
    color: C.orange,
    marginBottom: 7,
  },
  bodyText: {
    color: C.muted,
    fontSize: 12,
    lineHeight: 18,
  },
  pill: {
    alignSelf: "flex-start",
    marginTop: 9,
    backgroundColor: "#FCE7F3",
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  pillText: {
    color: C.pink,
    fontSize: 10,
    fontWeight: "700",
  },
  note: {
    color: C.muted,
    fontSize: 10,
    lineHeight: 15,
    marginTop: 15,
  },
  listItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: "#F0F2F7",
    gap: 10,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  itemContent: {
    flex: 1,
  },
  itemTitle: {
    color: C.navy,
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 4,
  },
  review: {
    color: C.blue,
    fontSize: 11,
    fontWeight: "700",
  },
  actionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginTop: 15,
    paddingTop: 13,
    borderTopWidth: 1,
    borderTopColor: "#F0F2F7",
  },
  actionIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: "#EAF0FF",
    alignItems: "center",
    justifyContent: "center",
  },
  iconText: {
    color: C.blue,
    fontSize: 22,
    fontWeight: "800",
  },
  arrow: {
    fontSize: 27,
    color: C.muted,
  },
  planRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    marginTop: 15,
  },
  planNumber: {
    width: 27,
    height: 27,
    borderRadius: 9,
    backgroundColor: "#EAF0FF",
    alignItems: "center",
    justifyContent: "center",
  },
  planNumberText: {
    color: C.blue,
    fontWeight: "800",
  },
  planText: {
    flex: 1,
    color: C.navy,
    fontSize: 12,
    lineHeight: 18,
  },
  learningCard: {
    backgroundColor: "#F7F8FD",
    padding: 13,
    borderRadius: 12,
    marginTop: 11,
  },
  learningTitle: {
    color: C.navy,
    fontSize: 13,
    fontWeight: "800",
    marginBottom: 5,
  },
  privacyCard: {
    backgroundColor: C.navy,
    padding: 18,
    borderRadius: 18,
    marginBottom: 16,
  },
  privacyTitle: {
    color: C.white,
    fontSize: 17,
    fontWeight: "800",
    marginBottom: 8,
  },
  privacyText: {
    color: "#DCE5FF",
    fontSize: 12,
    lineHeight: 19,
  },
  button: {
    backgroundColor: C.blue,
    padding: 15,
    borderRadius: 13,
    alignItems: "center",
  },
  buttonText: {
    color: C.white,
    fontWeight: "800",
    fontSize: 14,
  },
  avatar: {
    width: 43,
    height: 43,
    borderRadius: 22,
    backgroundColor: C.palePink,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#F9C9E3",
  },
  avatarText: {
    color: C.pink,
    fontSize: 17,
    fontWeight: "800",
  },
});
