import { useEffect, useEffectEvent, useState, useRef } from 'react'
import { Routes, Route } from 'react-router-dom'
import { IconPlus } from '@tabler/icons-react'

import './App.css'
import api from './utils/axios'
import Filters from './Filters/Filters'
import ApplicatonList from './ApplicationList/ApplicationList'
import useApplications from './hooks/useApplications'
import useMeta from './hooks/useMeta'
import Header from './header/header'
import Login from './login/login'
import ApplicationAdd from './ApplicationAdd/ApplicationAdd'
function Layout() {
  const { meta } = useMeta()
  const { handleQuery, fetchApplications, hasMore, cursor } = useApplications()
  return (
    <>
      <Header />
      <main>
        <Filters meta={meta} handleQuery={handleQuery} />
        <ApplicatonList onLoadMore={fetchApplications} hasMore={hasMore} cursor={cursor} />
        <ApplicationAdd reload={fetchApplications}/>
        <button className='add'>
          <IconPlus size={20} />
        </button>
      </main>
    </>
  )
}

function App() {

  return (
    <Routes>
      <Route path='/login' element={<Login />} />
      <Route path='/' element={<Layout />} />
    </Routes>

  )
}

export default App
