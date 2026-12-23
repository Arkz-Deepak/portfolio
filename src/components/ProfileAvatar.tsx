"use client"
import React, { useState } from 'react'
import { profileData } from '@/data/profile'

interface ProfileAvatarProps {
  className?: string
  alt?: string
  priority?: boolean
}

export default function ProfileAvatar({
  className = "w-full h-full object-cover",
  alt = `${profileData.name} — Robotics and Automation Engineer`,
  priority = false
}: ProfileAvatarProps) {
  // Source fallback chain: 1. SEO portrait -> 2. Google Drive CDN -> 3. profile.jpg
  const sources = [
    profileData.avatarUrl || '/deepak-r-robotics-engineer.png',
    profileData.driveAvatarUrl || 'https://lh3.googleusercontent.com/d/1t6hQ1fs7cHKKlhqdNVc4k9VxU5aJFZ51',
    '/profile.jpg'
  ]

  const [currentIndex, setCurrentIndex] = useState(0)

  const handleError = () => {
    if (currentIndex < sources.length - 1) {
      setCurrentIndex((prev) => prev + 1)
    }
  }

  return (
    <img
      src={sources[currentIndex]}
      alt={alt}
      title={alt}
      width={1199}
      height={1312}
      loading={priority ? 'eager' : 'lazy'}
      onError={handleError}
      className={className}
      data-testid="profile-avatar-img"
    />
  )
}
