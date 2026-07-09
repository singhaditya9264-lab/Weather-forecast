
    let cityName=document.querySelector(".weather_city");
    let dateTime=document.querySelector(".weather_date_time");
    let w_forecast=document.querySelector(".weather_forecast");
    let w_icon=document.querySelector(".weather_icon");
    let w_temperature=document.querySelector(".weather_temperature");
    let w_minTemp=document.querySelector(".weather_min");
    let w_maxTemp=document.querySelector(".weather_max");
    let w_feelslike=document.querySelector(".weather_feelslike")
    let w_humidity=document.querySelector(".weather_humidity")
    let w_wind=document.querySelector(".weather_wind")
    let w_pressure=document.querySelector(".weather_pressure")
    let citySearch=document.querySelector(".weather_search")
   
   
   
   
    const getCountryName=(code)=>{
      return new Intl.DisplayNames(["en"],{type:"region"}).of(code);
    }
    // To get date time
    const getdateTime=(dt)=>{
      const currdate=new Date(dt*1000);
      console.log(currdate);

      const option={
        weekday:"long",
        year:"numeric",
        month:"long",
        day:"numeric",
        hour:"numeric",
        minute:"numeric"

      };
      const formatter= new Intl.DateTimeFormat("en-US", option);
      return formatter.format(currdate);

      
      

      };
    let city="lucknow";
    citySearch.addEventListener("submit",(e)=>{
      e.preventDefault();
      let cityName=document.querySelector(".city_name");
      console.log(cityName.value);
      
      city=cityName.value;

      getWeatherData();

      cityName.value="";
    })


    

    const getWeatherData=async()=>{
    const weatherUrl=`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=4f8e351386c9c7c241888f1222a97448`;
    try{
      const res= await fetch(weatherUrl);
      const data = await res.json();
      const {main ,name ,weather ,wind ,sys , dt }=data;

      cityName.innerHTML=`${name} ,  ${getCountryName(sys.country)}`;
      dateTime.innerHTML=getdateTime(dt);


      w_forecast.innerHTML=weather[0].main;
      w_icon.innerHTML=`<img src="https://openweathermap.org/img/wn/${weather[0].icon}@4x.png">`


      w_temperature.innerHTML=`${main.temp}&#176`;
      w_minTemp.innerHTML=`Min:${main.temp_min.toFixed()}&#176`;
      w_maxTemp.innerHTML=`Max:${main.temp_max.toFixed()}&#176`;
      w_feelslike.innerHTML=`${main.feels_like.toFixed()}&#176`;
      w_humidity.innerHTML=`${main.humidity}%`;
      w_wind.innerHTML=`${wind.speed}m/s`;
      w_pressure.innerHTML=`${main.pressure}hPa`;
      

    }catch (error){
      console.log(error);
      

    }



    };
    window.addEventListener("load",getWeatherData);