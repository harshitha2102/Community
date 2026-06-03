import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function CommunityScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
  showsVerticalScrollIndicator={false}
  contentContainerStyle={{
    paddingBottom: 100,
  }}
>

        {/* Header */}
        <View style={styles.header}>
          <Ionicons name="people" size={28} color="#6C3BFF" />

          <Text style={styles.headerTitle}>Community</Text>

          <View>
            <Ionicons
              name="notifications-outline"
              size={28}
              color="#6C3BFF"
            />

            <View style={styles.badge}>
              <Text style={styles.badgeText}>3</Text>
            </View>
          </View>
        </View>

        <View style={styles.searchRow}>
  <View style={styles.searchContainer}>
    <Ionicons
      name="search-outline"
      size={20}
      color="#888"
    />

    <TextInput
      placeholder="Search posts, topics, users..."
      style={styles.searchInput}
    />
  </View>

  <TouchableOpacity style={styles.postBtn}>
    <Ionicons name="add" size={20} color="#fff" />
    <Text style={styles.postBtnText}>
      Post
    </Text>
  </TouchableOpacity>
</View>
        {/* Categories */}
        <View style={styles.categoryRow}>
          <TouchableOpacity style={styles.activeChip}>
            <Text style={styles.activeChipText}>All</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.chip}>
            <Text>GS1</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.chip}>
            <Text>GS2</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.chip}>
            <Text>GS3</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.filterBtn}>
            <Ionicons
              name="options-outline"
              size={18}
              color="#555"
            />
          </TouchableOpacity>
        </View>
        {/* Banner */}
        <View style={styles.banner}>
          <View style={{ flex: 1 }}>
            <Text style={styles.bannerTitle}>
              Learn Together.
            </Text>

            <Text style={styles.bannerTitle}>
              Grow Together.
            </Text>

            <Text style={styles.bannerDesc}>
              Share ideas, solve doubts and stay
              ahead in your UPSC journey.
            </Text>
          </View>

          <Image
            source={require("../../assets/images/banner.png")}
            style={styles.bannerImage}
          />
        </View>

        {/* Tabs */}
        <View style={styles.tabs}>
          <TouchableOpacity style={styles.activeTab}>
            <Text style={styles.activeTabText}>🔥 Top</Text>
          </TouchableOpacity>

          <TouchableOpacity>
            <Text>🕒 Latest</Text>
          </TouchableOpacity>

          <TouchableOpacity>
            <Text>👥 Following</Text>
          </TouchableOpacity>
        </View>

        {/* CARD 1 */}
        <View style={styles.card}>
          <View style={styles.userRow}>
            <View style={styles.userLeft}>
              <Image
                source={require("../../assets/images/user1.jpg")}
                style={styles.avatar}
              />

              <View>
                <View style={{ flexDirection: "row" }}>
                  <Text style={styles.userName}>
                    Riya Sharma
                  </Text>

                  <View style={styles.gsBadge}>
                    <Text style={styles.gsText}>
                      GS1
                    </Text>
                  </View>
                </View>

                <Text style={styles.time}>
                  2 hrs ago
                </Text>
              </View>
            </View>

            <Ionicons
              name="ellipsis-horizontal"
              size={20}
            />
          </View>

          <View style={styles.contentRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.postTitle}>
                Difference between Bhakti
                Movement in North and South
                India?
              </Text>

              <Text style={styles.postDesc}>
                Can someone help me understand
                the key differences?
              </Text>

              <View style={styles.tagRow}>
                <View style={styles.tag}>
                  <Text>History</Text>
                </View>

                <View style={styles.tag}>
                  <Text>Culture</Text>
                </View>
              </View>
            </View>

            <Image
              source={require("../../assets/images/temple.jpg")}
              style={styles.sideImage}
            />
          </View>

          <View style={styles.actionRow}>
            <Text>👍 45</Text>
            <Text>💬 18</Text>
            <Text>↗ Share</Text>
            <Text style={{ color: "red" }}>
              🚩 Report
            </Text>
          </View>
        </View>

        {/* CARD 2 */}
        <View style={styles.card}>
          <View style={styles.userRow}>
            <View style={styles.userLeft}>
              <Image
                source={require("../../assets/images/user2.jpg")}
                style={styles.avatar}
              />
              

              <View>
                <View style={{ flexDirection: "row" }}>
                  <Text style={styles.userName}>
                    Neha Joshi
                  </Text>

                  <View style={styles.gsBadge}>
                    <Text style={styles.gsText}>
                      GS2
                    </Text>
                  </View>
                </View>

                <Text style={styles.time}>
                  4 hrs ago
                </Text>
              </View>
            </View>
            <Ionicons
    name="ellipsis-horizontal"
    size={20}
    color="#000"
  />
          </View>

          <View style={styles.contentRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.postTitle}>
                How to connect Fundamental
                Duties with Governance?
              </Text>

              <Text style={styles.postDesc}>
                Any tips or examples from
                recent initiatives?
              </Text>
            </View>

            <Image
              source={require("../../assets/images/parliament.jpg")}
              style={styles.sideImage}
            />
          </View>
          <View style={styles.actionRow}>
            <Text>👍 45</Text>
            <Text>💬 18</Text>
            <Text>↗ Share</Text>
            <Text style={{ color: "red" }}>
              🚩 Report
            </Text>
          </View>
        </View>

        {/* CARD 3 */}
        
        
        <View style={styles.card}>
          <View style={styles.userRow}>
  <View style={styles.userLeft}>
    <Image
      source={require("../../assets/images/user3.jpg")}
      style={styles.avatar}
    />

    <View>
      <View style={{ flexDirection: "row" }}>
        <Text style={styles.userName}>
          Vikram Singh
        </Text>

        <View style={styles.gsBadge}>
          <Text style={styles.gsText}>
            GS3
          </Text>
        </View>
      </View>

      <Text style={styles.time}>
        6 hrs ago
      </Text>
    </View>
  </View>

  <Ionicons
    name="ellipsis-horizontal"
    size={20}
    color="#000"
  />
</View>
          <View style={styles.contentRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.postTitle}>
                Impact of Climate Change on
                Indian Agriculture
              </Text>

              <Text style={styles.postDesc}>
                Key challenges and possible
                sustainable solutions.
              </Text>
            </View>

            <Image
              source={require("../../assets/images/climate.jpg")}
              style={styles.sideImage}
            />
          </View>
          <View style={styles.actionRow}>
            <Text>👍 45</Text>
            <Text>💬 18</Text>
            <Text>↗ Share</Text>
            <Text style={{ color: "red" }}>
              🚩 Report
            </Text>
          </View>
        </View>

      </ScrollView>

      <View style={styles.bottomNav}>
  <Ionicons
    name="home-outline"
    size={22}
    color="#777"
  />

  <Ionicons
    name="book-outline"
    size={22}
    color="#777"
  />

  <Ionicons
    name="school-outline"
    size={22}
    color="#777"
  />

  <Ionicons
    name="people"
    size={22}
    color="#6C3BFF"
  />

  <Ionicons
    name="person-outline"
    size={22}
    color="#777"
  />
</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:{
 flex:1,
 backgroundColor:"#F7F5FF",
 maxWidth:430,
 width:"100%",
 alignSelf:"center"
    },
  header:{
    flexDirection:"row",
    justifyContent:"space-between",
    alignItems:"center",
    padding:20
  },

  headerTitle:{
    fontSize:28,
    fontWeight:"700"
  },

  badge:{
    position:"absolute",
    right:-5,
    top:-5,
    backgroundColor:"red",
    width:18,
    height:18,
    borderRadius:9,
    justifyContent:"center",
    alignItems:"center"
  },

  badgeText:{
    color:"#fff",
    fontSize:10
  },
  searchRow:{
  flexDirection:"row",
  alignItems:"center",
  paddingHorizontal:20,
  marginTop:10,
},

  searchContainer:{
 flex:1,
 flexDirection:"row",
 backgroundColor:"#fff",
 borderRadius:15,
 padding:14,
 alignItems:"center",
 marginRight:10
},
  searchInput:{
    marginLeft:10,
    flex:1
  },

  categoryRow:{
    flexDirection:"row",
    paddingHorizontal:20,
    marginTop:15,
    gap:8
  },

  activeChip:{
    backgroundColor:"#6C3BFF",
    paddingHorizontal:15,
    paddingVertical:10,
    borderRadius:12
  },

  activeChipText:{
    color:"#fff"
  },

  chip:{
    backgroundColor:"#fff",
    paddingHorizontal:15,
    paddingVertical:10,
    borderRadius:12
  },

  filterBtn:{
    backgroundColor:"#fff",
    padding:10,
    borderRadius:12
  },

  postBtn:{
 backgroundColor:"#6C3BFF",
 width:80,
 alignSelf:"flex-end",
 marginRight:20,
 marginTop:2,
 paddingVertical:14,
 borderRadius:14,
 flexDirection:"row",
 justifyContent:"center",
 alignItems:"center"
},
  postBtnText:{
    color:"#fff",
    marginLeft:8,
    fontWeight:"700"
  },

  banner:{
    flexDirection:"row",
    backgroundColor:"#EEE6FF",
    marginHorizontal:20,
    borderRadius:20,
    padding:15,
    alignItems:"center"
  },
bannerImage:{
 width:180,
 height:150,
 resizeMode:"contain"
},
  bannerTitle:{
    fontSize:22,
    fontWeight:"700",
    color:"#4C2BD9"
  },

  bannerDesc:{
    color:"#666",
    marginTop:8
  },

  tabs:{
    flexDirection:"row",
    justifyContent:"space-around",
    marginVertical:20
  },

  activeTab:{
    backgroundColor:"#EDE5FF",
    paddingHorizontal:20,
    paddingVertical:10,
    borderRadius:12
  },

  activeTabText:{
    color:"#6C3BFF",
    fontWeight:"700"
  },

  card:{
    backgroundColor:"#fff",
    marginHorizontal:20,
    marginBottom:20,
    borderRadius:24,
    padding:15
  },

  userRow:{
    flexDirection:"row",
    justifyContent:"space-between"
  },

  userLeft:{
    flexDirection:"row",
    alignItems:"center"
  },

  avatar:{
    width:45,
    height:45,
    borderRadius:22,
    marginRight:10
  },

  userName:{
    fontWeight:"700"
  },

  time:{
    color:"#777",
    fontSize:12
  },

  gsBadge:{
    backgroundColor:"#EDE5FF",
    marginLeft:8,
    paddingHorizontal:8,
    borderRadius:8
  },

  gsText:{
    color:"#6C3BFF",
    fontSize:12
  },

  contentRow:{
    flexDirection:"row",
    marginTop:15
  },

  sideImage:{
 width:130,
 height:110,
 borderRadius:14,
 marginLeft:12
},

  postTitle:{
    fontSize:16,
    fontWeight:"700"
  },

  postDesc:{
    color:"#666",
    marginTop:8
  },

  tagRow:{
    flexDirection:"row",
    marginTop:10
  },

  tag:{
    backgroundColor:"#F3F3F3",
    paddingHorizontal:10,
    paddingVertical:5,
    borderRadius:8,
    marginRight:8
  },

  actionRow:{
    flexDirection:"row",
    justifyContent:"space-between",
    marginTop:15
  },

  bottomNav:{
    height:70,
    backgroundColor:"#fff",
    flexDirection:"row",
    justifyContent:"space-around",
    alignItems:"center"
  },
  navItem:{
  alignItems:"center",
},

navText:{
  fontSize:11,
  marginTop:4,
  color:"#777",
}
});