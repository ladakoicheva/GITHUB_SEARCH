import {
  Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale,
  LinearScale,
  BarElement,
} from 'chart.js';
import { useEffect, useMemo, useState } from 'react';
import { Bar, Doughnut } from 'react-chartjs-2';
import Setting from './Setting/Setting';


ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale,
  LinearScale,
  BarElement
);



const options = {
  responsive: true,


  plugins: {
    legend: {
      display: false,
      position: 'top',
    },

  },
};

const optionsForBar = {
  responsive: true,


  plugins: {
    legend: {
      display: false,
      position: 'top',
    },

  },
  scales: {
    x: {
   
      ticks: {
        display: false,
        color: '#f5eeee'
      },
      grid: {
        display: false
      }
    },
    y: {
      maxBarThickness: 50,
      ticks: {
        color: '#fdfdfd'
      },
      grid: {
        display: false
      }

    }

  }
}

const getRandomColor = () => {
  const red = random();
  const green = random();
  const blue = random();
  return { backgroundColor: `rgba(${red}, ${green}, ${blue}, 0.6)`, borderColor: `rgb(${red}, ${green}, ${blue})` }
}

const random = () => {
  return Math.floor(Math.random() * 255)
}

const getColors = (repos) => {
  const colors = repos.reduce((acum, el) => {
    const colors = getRandomColor();
    acum.backgroundColor.push(colors.backgroundColor)
    acum.borderColor.push(colors.borderColor)
    return acum
  }, { backgroundColor: [], borderColor: [] })
  return colors
}

export default function Charts({ repos }) {

  const [userRepos, setUserRepos] = useState(repos);
  const [isOpenSetting, setIsOpenSetting] = useState(false)
  const [colorData, setColorData] = useState(getColors(repos));
  const [chartType, setChartType] = useState('Bar')


  const changeChart = (e) => {
    setChartType(e.target.value);
  }




  const switchConfig = repos.map((el) => {
    return { id: el.id, isActive: true };
  })
  const [config, setConfig] = useState(switchConfig);


  const toggle = (index) => {
    const configData = [...config];
    configData[index].isActive = !configData[index].isActive;

    setConfig(configData)


  }



  const deleteRepo = (elem, i) => {

    toggle(i)
    const colorCopy = { ...colorData }
    const reposCopy = [...userRepos];


    const index = reposCopy.indexOf(elem);

    console.log(index)
    if (index === -1) return;

    reposCopy.splice(index, 1);
    colorCopy.backgroundColor.splice(index, 1);
    colorCopy.borderColor.splice(index, 1);

    setUserRepos(reposCopy);
    setColorData(colorCopy);
  }





  const addRepo = (el, index) => {
    toggle(index)
    const colorCopy = { ...colorData }
    const colors = getRandomColor();

    colorCopy.backgroundColor.push(colors.backgroundColor)
    colorCopy.borderColor.push(colors.borderColor)

    setUserRepos([...userRepos, el])
    setColorData(colorCopy);

  }



  const data = useMemo(() => {

    const info = userRepos.reduce((acum, el) => {
      acum.data.push(el.size);
      acum.labels.push(el.name);
      return acum;
    }, { data: [], labels: [] })

    const data = {
      labels: info.labels,
      datasets: [

        {
         
          label: 'Size ',
          data: info.data,
          backgroundColor: colorData.backgroundColor,
          borderColor: colorData.borderColor,
          borderWidth: 1,
        },
      ],
    };





    return data


  }, [userRepos]);




  return (

    < >
      {userRepos.length !== 0 ?

        <div className="mb-5 flex flex-wrap gap-2">
          <select className="min-h-11 rounded-xl border border-white/20 bg-[#342346] px-3 text-sm font-semibold text-white outline-none focus:border-[#c084fc] focus:ring-2 focus:ring-[#c084fc]/30" onChange={changeChart} value={chartType} name="" id="">
            <option value="Doughnut">Doughnut</option>
            <option value="Bar">Bar</option>
          </select>
          <button className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-xl bg-[#f472b6] px-4 text-sm font-bold text-[#25112d] transition hover:bg-[#e879f9]" onClick={() => setIsOpenSetting(!isOpenSetting)}>change setting</button >

        </div> : null}
      <section className="flex w-full flex-col items-center justify-center gap-5 md:flex-row md:items-start md:gap-6">

        {repos &&
          userRepos.length !== 0 ? <div className="w-full min-w-0 flex-1 md:max-w-2xl">
          {chartType == 'Doughnut' ? <Doughnut data={data} options={options} /> : <Bar options={optionsForBar} data={data} ></Bar>}
        </div> : null
        }

        {isOpenSetting &&
          <ul className="max-h-80 w-full min-w-0 overflow-auto rounded-2xl border border-white/10 bg-[#342346] p-2 md:max-w-xs">
            <Setting repos={repos} add={addRepo} deleteRepo={deleteRepo} toggle={toggle} config={config}></Setting>
          </ul>


        }
      </section>



    </>
  )
}





