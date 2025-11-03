import React, { Component, useState, useEffect} from 'react';
import { AppRegistry, PermissionsAndroid, Platform, Text, View, StyleSheet, Image, TextInput, ImageBackground, TouchableHighlight, Dimensions, ScrollView } from 'react-native';
import Constants from 'expo-constants';
import Geolocation from '@react-native-community/geolocation';

let deviceHeight = Dimensions.get('window').height;
let deviceWidth = Dimensions.get('window').width;

export default class App extends Component {
    state = {
      landingPage: 'block',
      feedPage: 'none',
      accountPage: 'none',
      postPage: 'none',
      url: "https://api.weather.gov/points/30.498,-97.7521",
      alertUrl: "https://api.weather.gov/alerts/active?area=TX",
      alerts: [],
      data: [],
      latitude: 30.498,
      longitude: -97.7521,
      locationStatus: "",
      hourly: "https://api.weather.gov/gridpoints/EWX/156,101/forecast/hourly",
      hourlyForecast: [],
      hourData: [],
      city: "Austin",
      state: "TX",
      stateInfo: "Current watches, warnings, and advisories for Texas",
      warningText: "",
    }
    
    handleFeed = () => {
      this.setState(state => ({
        feedPage: 'block',
        accountPage: 'none',
        postPage: 'none',
        landingPage: 'none',
      }));
      this.getData()
    }
    handlePost = () => {
      this.setState(state => ({
        feedPage: 'none',
        accountPage: 'none',
        postPage: 'block',
        landingPage: 'none',
      }));
      this.getData()
    }

    getData = () => {
      Geolocation.getCurrentPosition(
        //Will give you the current location
        (position) => {
          //getting the Longitude from the location json
          this.setState({
            currentLongitude:
            JSON.stringify(position.coords.longitude),
            currentLatitude:
            JSON.stringify(position.coords.latitude),
          })

        }, (error) => alert(error.message), { 
          enableHighAccuracy: true, timeout: 20000, maximumAge: 1000 
        }
      );

      this.setState({
        url: "https://api.weather.gov/points/"+this.state.latitude+","+this.state.longitude,
      })

      fetch(this.state.url)
        .then((resp) => resp.json())
        .then((json) => this.setState(state => ({
          data: json,
        })))
        .catch((error) => this.setState(state => ({
          data: error,
        })))
        
      this.setState({
        hourly: this.state.data.properties.forecastHourly,
        city: this.state.data.properties.relativeLocation.properties.city,
        state: this.state.data.properties.relativeLocation.properties.state,
        alertUrl: "https://api.weather.gov/alerts/active?area="+this.state.data.properties.relativeLocation.properties.state,
      })
        
      fetch(this.state.hourly)
        .then((resp) => resp.json())
        .then((json) => this.setState(state => ({
          hourlyForecast: json.properties.periods,
        })))
        .catch((error) => this.setState(state => ({
          hourlyForecast: error,
        })))

        fetch(this.state.alertUrl)
          .then((resp) => resp.json())
          .then((json) => this.setState(state => ({
            alerts: json.features,
          })))
          .catch((error) => this.setState(state => ({
            alerts: error,
        })))

        fetch(this.state.alertUrl)
          .then((resp) => resp.json())
          .then((json) => this.setState(state => ({
            stateInfo: json.title,
          })))
          .catch((error) => this.setState(state => ({
            stateInfo: error,
        })))

        if(this.state.alerts.length == 0) {
          this.setState({
            warningText: "No watches, warnings, or advisories!"
          })
        } else {
          this.setState({
            warningText: ""
          })
        }

    }

    
    render() {
        return (
            <View style={styles.container}>
                <View style={{display: this.state.feedPage, height: deviceHeight*7/8-deviceHeight/100}}>
                    <View style={styles.titleBar}>
                        <Text style={styles.title}>
                            The Weather Alert
                        </Text>
                    </View>
                    <View style={{alignItems: 'center', marginTop: deviceHeight/15, marginBottom: deviceHeight/15}}>
                      <Text style={styles.title2}>
                        My Location - {this.state.city}, {this.state.state}
                      </Text>
                    </View>
                    <View style={{height: deviceHeight*5/9, width: deviceWidth*98/100, backgroundColor: '#247BA0', borderRadius: 15}}>
                      <ScrollView style={{alignItems: 'center'}}>
                        {this.state.hourlyForecast.map((hour) => (
                          <View style={styles.postContainer}>
                            <Text style={styles.navButton2Text}>
                              {hour.startTime.substring(5, hour.startTime.indexOf("T"))} {hour.temperature}º{hour.temperatureUnit} {hour.shortForecast}
                            </Text>
                            <Text style={styles.navButtonText}>
                              Hour: {hour.startTime.substring(hour.startTime.indexOf("T")+1, hour.startTime.indexOf("T")+6)}
                            </Text>
                            <Text style={styles.navButtonText}>
                              Humidity: {hour.relativeHumidity.value}%
                            </Text>
                            <Text style={styles.navButtonText}>
                              Wind: {hour.windSpeed} {hour.windDirection}
                            </Text>
                            <Text style={styles.navButtonText}>
                              Dewpoint: {hour.dewpoint.value.toFixed(3)}ºC
                            </Text>
                            <Text style={styles.navButtonText}>
                              Chance of Precipitation: {hour.probabilityOfPrecipitation.value}%
                            </Text>
                          </View>
                        ))}
                      </ScrollView>
                    </View>
                </View>
                
                <View style={{display: this.state.postPage, height: deviceHeight*7/8-deviceHeight/100}}>
                    <View style={styles.titleBar}>
                        <Text style={styles.title}>
                            The Weather Alert
                        </Text>
                    </View>
                    
                    <View style={{textAlign: 'center', width: deviceWidth*98/100, marginTop: deviceHeight/30, marginBottom: deviceHeight/30}}>
                      <Text style={styles.title2}>
                        {this.state.stateInfo}
                      </Text>
                      <Text style={styles.title2}>
                        {this.state.warningText}
                      </Text>
                    </View>

                    <View style={{height: deviceHeight*5/9, width: deviceWidth*98/100, backgroundColor: '#247BA0', borderRadius: 15}}>
                      <ScrollView style={{alignItems: 'center'}}>
                        {this.state.alerts.map((alert) => (
                          <View style={styles.postContainer}>
                            <View>
                              <Text style={styles.navButton2Text}>
                                {alert.properties.severity} - {alert.properties.event}
                              </Text>
                            </View>
                            <View style={{marginBottom:deviceWidth/30}}>
                              <Text style={styles.navButton2Text}>
                                {alert.properties.senderName}
                              </Text>
                            </View>
                            <ScrollView>
                              <View>
                                <Text style={styles.navButtonText}>
                                  {alert.properties.areaDesc}
                                </Text>
                              </View>

                              <View>
                                <Text style={styles.navButtonText}>
                                  {alert.properties.description}
                                </Text>
                              </View>
                            </ScrollView>
                          </View>
                        ))}
                      </ScrollView>
                    </View>
                </View>
                
                <View style={{display: this.state.landingPage, height: deviceHeight*7/8-deviceHeight/100}}>
                <ImageBackground
                  style={{height: deviceHeight, width: deviceWidth}}
                  source={{uri: 'https://codehs.com/uploads/f53667f5bdb158cead2164c69fcaea9e'}}>
                    <View>
                      <View style={styles.titleBar}>
                          <Text style={styles.title}>
                              The Weather Alert
                          </Text>
                      </View>
                      <View style={{height: 3*deviceHeight/4, justifyContent: 'center', alignItems: 'center'}}>
                        <Image
                          source={{uri: 'https://codehs.com/uploads/7035505527d682a69357562ed19d33df'}}
                          style={{height: deviceHeight/5, width: deviceHeight/5}}
                          />
                        <View style={styles.title2Bar}>
                            <Text style={styles.title3}>
                                Navigate to get started!
                            </Text>
                        </View>
                      </View>
                    </View>
                    </ImageBackground>
                </View>
                
                <View style={styles.navbar}>
                    <TouchableHighlight style={styles.navButton}
                    onPress={this.handleFeed}
                    >
                        <Text style={styles.navButtonText}>
                            Weather
                        </Text>
                    </TouchableHighlight>
                    <TouchableHighlight style={styles.navButton}
                    onPress={this.handlePost}
                    >
                        <Text style={styles.navButtonText}>
                            State Alerts
                        </Text>
                    </TouchableHighlight>
                </View>
            </View>
        );
    }
}

const styles = StyleSheet.create({
    container: {
        height: deviceHeight,
        width: deviceWidth,
        alignItems: 'center',
        backgroundColor: '#7FBDD8'
    },
    titleBar: {
        height: deviceHeight/8,
        width: 98*deviceWidth/100,
        backgroundColor: "#247BA0",
        textAlign: 'center',
        justifyContent: 'center',
        borderRadius: 20,
        marginTop: deviceHeight/100,
        alignItems: 'center',
    },
    title2Bar: {
        height: deviceHeight/8,
        width: 98*deviceWidth/100,
        backgroundColor: "#247BA0",
        textAlign: 'center',
        justifyContent: 'center',
        borderRadius: 20,
        marginTop: deviceHeight/100,
        alignItems: 'center',
    },
    navbar: {
        height: deviceHeight/8,
        width: 98*deviceWidth/100,
        backgroundColor: "#247BA0",
        textAlign: 'center',
        justifyContent: 'center',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        marginTop: deviceHeight/100,
        flexDirection: 'row',
        alignItems: 'center',        
    },
    navButton: {
        height: deviceHeight/14,
        width: deviceWidth/3,
        backgroundColor: '#D0F1BF',
        borderColor: '#246A73',
        borderWidth: 2,
        borderRadius: 15,
        alignItems: 'center',
        justifyContent: 'center',
        margin: 10,
    },
    navButtonText: {
        fontSize: deviceHeight/40,
        textAlign: 'center',
        color: '#091540',
    },
    navButton2Text: {
        fontSize: deviceHeight/30,
        textAlign: 'center',
        color: '#091540',
    },
    title: {
        fontSize: deviceHeight/20,
        color: '#091540',
    },
    title2: {
        fontSize: deviceHeight/30,
        color: '#091540',
    },
    title3: {
        fontSize: deviceHeight/25,
        color: '#091540',
    },
    postContainer: {
        height: deviceHeight*2/6,
        width: 90*deviceWidth/100,
        backgroundColor: "#7FBDD8",
        textAlign: 'center',
        justifyContent: 'space-around',
        borderRadius: 20,
        alignItems: 'center',
        marginTop: deviceHeight/50,
        borderWidth: 5,
        borderColor: '#4f8fab',
    },
});
