import React, { useEffect, useState } from 'react'
import { useSearchParams, Navigate } from 'react-router-dom'
import { verifyEmailAPI } from '../../apis/Auth/authApi'
import Button from '@mui/material/Button';
import SaveIcon from '@mui/icons-material/Save';
import Stack from '@mui/material/Stack';
const AccountVerification = () => {
  let [searchParams] = useSearchParams()

  const { email, token } = Object.fromEntries([...searchParams])

  const [verified, setVerified] = useState(false) 

  if (!email || !token) {
    return <Navigate to="/404" replace />
  }

  useEffect(() => {
    if(email && token) {
      verifyEmailAPI(email, token)
        .then(() => {
          setVerified(true)
        })
        .catch(() => {
          setVerified(false)
        })
    }
  }, [email, token])

  if (!verified) {
    return (
      <Stack spacing={2}>
        <Stack direction="row" spacing={2}>
          <Button loading variant="outlined">
            Submit
          </Button>
        </Stack>
      </Stack>
    )
  }

  return (
    <Navigate
      to={`/login?verifiedEmail=${email}`}
      replace
    />
  )
}
export default AccountVerification
