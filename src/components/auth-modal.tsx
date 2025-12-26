"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Smartphone, Shield, ArrowLeft } from 'lucide-react'

interface AuthModalProps {
  isOpen: boolean
  onClose: () => void
  onAuthSuccess: (user: any) => void
}

export function AuthModal({ isOpen, onClose, onAuthSuccess }: AuthModalProps) {
  const [step, setStep] = useState<'mobile' | 'otp'>('mobile')
  const [mobileNumber, setMobileNumber] = useState('')
  const [otp, setOtp] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [userId, setUserId] = useState('')

  const handleSendOTP = async () => {
    if (!mobileNumber || mobileNumber.length !== 10) {
      setError('Please enter a valid 10-digit mobile number')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ mobileNumber }),
      })

      const data = await response.json()

      if (data.success) {
        setUserId(data.userId)
        setStep('otp')
        setError('')
      } else {
        setError(data.message || 'Failed to send OTP')
      }
    } catch (error) {
      console.error('Send OTP error:', error)
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyOTP = async () => {
    if (!otp || otp.length !== 6) {
      setError('Please enter a valid 6-digit OTP')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ mobileNumber, otp }),
      })

      const data = await response.json()

      if (data.success) {
        onAuthSuccess(data.user)
        onClose()
        // Reset form
        setMobileNumber('')
        setOtp('')
        setStep('mobile')
        setError('')
      } else {
        setError(data.message || 'Invalid OTP')
      }
    } catch (error) {
      console.error('Verify OTP error:', error)
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleBack = () => {
    setStep('mobile')
    setOtp('')
    setError('')
  }

  const formatMobileNumber = (value: string) => {
    return value.replace(/\D/g, '').slice(0, 10)
  }

  const formatOTP = (value: string) => {
    return value.replace(/\D/g, '').slice(0, 6)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            {step === 'mobile' ? (
              <Smartphone className="h-12 w-12 text-orange-500" />
            ) : (
              <Shield className="h-12 w-12 text-green-500" />
            )}
          </div>
          <CardTitle className="text-2xl">
            {step === 'mobile' ? 'Welcome to INR99.Academy' : 'Enter OTP'}
          </CardTitle>
          <CardDescription>
            {step === 'mobile' 
              ? 'Enter your mobile number to get started'
              : `We've sent a 6-digit OTP to ${mobileNumber}`
            }
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {step === 'mobile' ? (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="mobile">Mobile Number</Label>
                <Input
                  id="mobile"
                  type="tel"
                  placeholder="Enter 10-digit mobile number"
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(formatMobileNumber(e.target.value))}
                  maxLength={10}
                  className="text-center text-lg"
                />
              </div>
              
              <Button 
                onClick={handleSendOTP}
                disabled={loading || mobileNumber.length !== 10}
                className="w-full bg-orange-500 hover:bg-orange-600"
              >
                {loading ? 'Sending OTP...' : 'Send OTP'}
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="otp">Enter 6-digit OTP</Label>
                <Input
                  id="otp"
                  type="text"
                  placeholder="Enter OTP"
                  value={otp}
                  onChange={(e) => setOtp(formatOTP(e.target.value))}
                  maxLength={6}
                  className="text-center text-lg text-2xl tracking-widest"
                />
              </div>
              
              <Button 
                onClick={handleVerifyOTP}
                disabled={loading || otp.length !== 6}
                className="w-full bg-green-500 hover:bg-green-600"
              >
                {loading ? 'Verifying...' : 'Verify OTP'}
              </Button>
              
              <Button 
                variant="outline" 
                onClick={handleBack}
                className="w-full"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
            </div>
          )}

          <div className="text-center text-sm text-gray-500">
            {step === 'mobile' ? (
              <p>
                By continuing, you agree to our{' '}
                <button className="text-orange-500 hover:underline">Terms of Service</button>{' '}
                and{' '}
                <button className="text-orange-500 hover:underline">Privacy Policy</button>
              </p>
            ) : (
              <p>
                Didn't receive OTP?{' '}
                <button 
                  onClick={handleSendOTP}
                  disabled={loading}
                  className="text-orange-500 hover:underline"
                >
                  Resend OTP
                </button>
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}