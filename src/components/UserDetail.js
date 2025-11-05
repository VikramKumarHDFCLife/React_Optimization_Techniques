import React, { memo, useMemo } from 'react';

// Memoized UserDetail component
const UserDetail = memo(({ user }) => {
  // Use useMemo to compute formatted address
  const formattedAddress = useMemo(() => {
    if (!user.address) return 'N/A';
    
    const { street, suite, city, zipcode } = user.address;
    return `${street}${suite ? `, ${suite}` : ''}, ${city} ${zipcode}`;
  }, [user.address]);

  // Use useMemo to compute geo coordinates
  const geoCoordinates = useMemo(() => {
    if (!user.address?.geo) return 'N/A';
    
    const { lat, lng } = user.address.geo;
    return `${lat}, ${lng}`;
  }, [user.address?.geo]);

  return (
    <div className="user-detail">
      <h2>{user.name}'s Profile</h2>
      
      <div className="detail-grid">
        <div className="detail-section">
          <h3>Contact Information</h3>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone:</strong> {user.phone || 'N/A'}</p>
          <p><strong>Website:</strong> {user.website || 'N/A'}</p>
        </div>

        <div className="detail-section">
          <h3>Address</h3>
          <p><strong>Address:</strong> {formattedAddress}</p>
          <p><strong>Coordinates:</strong> {geoCoordinates}</p>
        </div>

        <div className="detail-section">
          <h3>Company</h3>
          <p><strong>Company:</strong> {user.company?.name || 'N/A'}</p>
          <p><strong>Business:</strong> {user.company?.bs || 'N/A'}</p>
          <p><strong>Catchphrase:</strong> {user.company?.catchPhrase || 'N/A'}</p>
        </div>

        <div className="detail-section">
          <h3>Account Details</h3>
          <p><strong>Username:</strong> @{user.username}</p>
          <p><strong>User ID:</strong> {user.id}</p>
        </div>
      </div>
    </div>
  );
});

UserDetail.displayName = 'UserDetail';

export default UserDetail;
