import { Workout } from '../types/workout'
import sitUps from '../public/images/situps.png'
import squats from '../public/images/squats.png'
import pushUps from '../public/images/pushups.png'
import jumpingJacks from '../public/images/jumpingjacks.png'
import deadbug from '../public/images/deadbug.png'
import plank from '../public/images/plank.png'

export const workouts: Workout[] = [
  {
    id: 1,
    name: "Sit Ups",
    workTime: 60,
    image: sitUps.src
  },
  {
    id: 2,
    name: "Squats",
    workTime: 45,
    image: squats.src
  },
  {
    id: 3,
    name: "Push Ups",
    workTime: 30,
    image: pushUps.src
  },
  {
    id: 4,
    name: "Jumping Jacks",
    workTime: 30,
    image: jumpingJacks.src
  }, 
  {
    id: 5,
    name: "Deadbug",
    workTime: 60,
    image: deadbug.src
  }, 
  {
    id: 6,
    name: "Plank",
    workTime: 45,
    image: plank.src
  },
]
