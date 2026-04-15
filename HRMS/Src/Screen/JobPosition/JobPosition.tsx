import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native';
import TopHeader from '../../Component/TopHeader/TopHeader';
import JobTitle from './JobComponents/JobTitle';
import Colors from '../../Constants/Colors';
import AboutJob from './JobComponents/AboutJob';
import Skills from './JobComponents/Skills';
import Document from './JobComponents/Documents';
import ConnectingHr from './JobComponents/ConnectingHr';
import CountryData from '../../Utils/CountryData';
import { useSelector, useDispatch } from 'react-redux';
import { getStateList } from '../../Modules/getStateList';
import { getCityList } from '../../Modules/getCityList';
import { addUserJob } from '../../Modules/addUserJob';
export default function JobPosition() {
 const dispatch = useDispatch();
 const jobType = [
  { id: 1, title: 'Full Time' },
  { id: 2, title: 'Part Time' }
 ];
 const workLocation = [
  { id: 1, title: 'Specific' },
  { id: 2, title: 'AnyTime' }
 ];
 const data = [
  { id: 1, title: 'title' },
  { id: 2, title: 'title' }
 ];
 const workType = [
  { id: 1, title: 'Maxxoffice' },
  { id: 2, title: 'Maxxflex' },
  { id: 3, title: 'On Site' }
 ];
 const skillData = [
  { id: 1, title: 'React' },
  { id: 2, title: 'React-Native' },
  { id: 3, title: 'Angular' },
  { id: 4, title: 'Php' },
  { id: 5, title: 'Web Designing' }
 ];

 const [isButton, setIsButton] = useState(1);
 const [selectedHr, setSelectedHr] = useState(false);
 const [shiftArr, setShiftArr] = useState([]);
 const [stateArr, setStateArr] = useState([]);
 const [cityArr, setCityArr] = useState([]);
 const [workLocationStatic, setWorkLocationStatic] = useState(workLocation);
 const [workLocationArr, setWorkLocationArr] = useState([]);
 const [experience, setExperience] = useState(0);
 const [availPost, setAvailPost] = useState(0);
 const [offerText, setOfferText] = useState('');
 const [workId, setWorkId] = useState<any>('');
 const [description, setDescription] = useState<any>('');
 const [responsibility, setResponsibility] = useState<any>('');
 const [country, setCountry] = useState<any>('');
 const [state, setState] = useState<any>('');
 const [city, setCity] = useState<any>('');
 const [loactionId, setLocationId] = useState<any>('');
 const [jobId, setJobId] = useState<any>('');

 const getJobData = () => {
  //@ts-ignore
  dispatch<any>(addUserJob()).then((response: any) => {
   console.warn('job list data', response?.payload?.shift_Name);
   const modifyArr = response?.payload?.shift_Name?.map(
    (item: any, index: any) => {
     return { id: item?.id, title: item?.shift_name };
    }
   );
   console.warn('modifyArr city', modifyArr);
   setShiftArr(modifyArr);
   const modifyLocation = response?.payload?.location?.map(
    (item: any, index: any) => {
     return { id: item?.id, title: item?.officname };
    }
   );
   setWorkLocationArr(modifyLocation);
  });
 };
 const getAllState = (id: any) => {
  //@ts-ignore
  dispatch<any>(getStateList(id)).then((response: any) => {
   console.warn('state list', response?.payload);
   const modifyArr = response?.payload?.map((item: any, index: any) => {
    return { id: item?.id, title: item?.name };
   });
   console.warn('modifyArr city', modifyArr);
   setStateArr(modifyArr);
  });
 };
 const getAllCity = (id: any) => {
  //@ts-ignore
  dispatch<any>(getCityList(id)).then((response: any) => {
   console.warn('city list', response?.payload);
   const modifyArr = response?.payload?.map((item: any, index: any) => {
    return { id: item?.id, title: item?.name };
   });
   console.warn('modifyArr city', modifyArr);
   setCityArr(modifyArr);
  });
 };

 useEffect(() => {
  getJobData();
 }, []);

 return (
  <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
   <TopHeader heading={'Job Position'} />
   {selectedHr && (
    <ConnectingHr
     data={data}
     onPressBack={() => {
      setSelectedHr(!selectedHr), setIsButton(1);
     }}
    />
   )}
   {isButton == 1 ? (
    <JobTitle
     jobType={jobType}
     workType={workType}
     shiftType={shiftArr}
     countryData={CountryData}
     stateData={stateArr}
     cityData={cityArr}
     workLocationData={workId == 2 ? workLocationStatic : workLocationArr}
     onPressNext={() => setIsButton(2)}
     sendJobType={(item: any) => {
      setJobId(item?.id);
     }}
     onSelectHr={() => {
      setSelectedHr(!selectedHr), setIsButton(0);
     }}
     sendCountryData={(item: any) => {
      getAllState(item?.id), setCountry(item?.id);
     }}
     sendStateData={(item: any) => {
      getAllCity(item?.id), setState(item?.id);
     }}
     sendCityData={(item: any) => setCity(item?.id)}
     sendWorkLocation={(item: any) => {
      setLocationId(item?.id);
     }}
     sendWorkLType={(item: any) => {
      setWorkId(item?.id), console.warn('ttt', item);
     }}
     increaseExperience={() => setExperience(experience + 1)}
     decreaseExperience={() =>
      setExperience(experience == 0 ? 0 : experience - 1)
     }
     experienceText={experience}
     increasePost={() => setAvailPost(availPost + 1)}
     decreasePost={() => setAvailPost(availPost == 0 ? 0 : availPost - 1)}
     postText={availPost}
     onChangeOfferText={(text: any) => setOfferText(text)}
    />
   ) : isButton == 2 ? (
    <AboutJob
     onPressBack={() => setIsButton(1)}
     onPressNext={() => setIsButton(3)}
     onChangeDescription={(text: any) => setDescription(text)}
     onChangeResponsibility={(text: any) => setResponsibility(text)}
    />
   ) : isButton == 3 ? (
    <Skills
     onPressBack={() => setIsButton(2)}
     onPressNext={() => setIsButton(4)}
     departmentData={skillData}
    />
   ) : (
    isButton == 4 && <Document onPressBack={() => setIsButton(3)} />
   )}
  </SafeAreaView>
 );
}
