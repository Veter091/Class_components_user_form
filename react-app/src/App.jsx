import './App.css'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import Select from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import Checkbox from '@mui/material/Checkbox'
import FormControlLabel from '@mui/material/FormControlLabel'
import { Component } from 'react'

class App extends Component {


  state = {
    name: '',
    email: '', 
    countries: [],
    selectCountry: '',
    citys: [],
    selectCity: '',
    showPhone: false,
    number: ''
  }
  

  changePhoneCheckbox = () => {
    this.setState({
      showPhone: !this.state.showPhone
    })
  }


  componentDidMount() {

    fetch(`https://countriesnow.space/api/v0.1/countries`)
      .then(response => response.json())
      .then(result => {

        this.setState({
          countries: result.data
        })

        console.log(result.data)
      })
  }

  chooseCity = (city) => {
    this.setState({
      citys: city
    })
  }

  sendDataForm = () => {

    if (this.state.name  === ''|| this.state.email === '' || this.state.selectCountry === '' || this.state.selectCity === '') return

    if (this.state.showPhone && this.state.number === '') return  




    console.log(
      `Имя: ${this.state.name}, Почта: ${this.state.email}, Страна: ${this.state.selectCountry}, Город: ${this.state.selectCity}, Телефон: ${this.state.number}`
    )
  }

  render() {

    const {
      name,
      email,
      countries,
      selectCountry,
      citys,
      selectCity,
      showPhone,
      number
    } = this.state

  return (
    <>

    <div className="container">

    <TextField
    label='Имя пользователя'
    value={name}
    onChange={(e) => this.setState({
      name: e.target.value
    })}
    />

    <TextField
    label='Email'
    type='email'
    value={email}
    onChange={(e) => this.setState({
      email: e.target.value
    })}
    placeholder='example@mail.com'
    />

    <FormControl>
      <InputLabel>Страна</InputLabel>

      <Select
      label='Страна'
      value={selectCountry}
      onChange={(e) => {
        const neededCitys = countries.find(country => country.country === e.target.value)

        this.setState({
        selectCountry: e.target.value,
        citys: neededCitys.cities,
        selectCity: ''
      })
      }
      }>

        {countries.map(country => (
          <MenuItem 
          key={country.iso2} 
          value={country.country}>
            {country.country}
          </MenuItem>
        ))}

      </Select>

    </FormControl>

    <FormControl>
      <InputLabel>Город</InputLabel>

      <Select
      label='Город'
      value={selectCity}
      onChange={(e) => this.setState({
            selectCity: e.target.value,
          })}>

        {citys.map(city => (
          <MenuItem 
          key={city} 
          value={city}
          >
            {city}
          </MenuItem>
        ))}

      </Select>

    </FormControl>
    
    <FormControlLabel
    control={<Checkbox onChange={this.changePhoneCheckbox}/>}
    label='Добавить телефон'/>

    {showPhone
    ? 
    <>
    <TextField
    label='Number Phone'
    value={number}
    onChange={(e) => this.setState({
      number: e.target.value
    })}
    />
    </>
    : ''}

    <Button
    onClick={this.sendDataForm}
    variant="contained"
    color="primary">
      Отправить
    </Button>

    </div>
      
    </>
  )
}
}

export default App
