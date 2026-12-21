package com.codekar.backend.service;

import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.security.Keys;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;

@Service
public class JwtService {
    @Value("${jwt.secret}")
    private String SECRET;

    @Value("${jwt.expiration}")
    private Long expirationMs;

    public SecretKey getSigningKey(){
        return Keys.hmacShaKeyFor(SECRET.getBytes(StandardCharsets.UTF_8));
    }

    public String generateToken(UserDetails userDetails){
        Date now = new Date();
        Date expiration = new Date(now.getTime() + expirationMs);

        return Jwts.builder()
                .subject(userDetails.getUsername())
                .issuedAt(now)
                .claim("role" , "USER") //added so that on every we don't have to do DB call to get role
                .expiration(expiration)
                .signWith(getSigningKey())
                .compact();
    }

    public Claims getAllClaims(String token){
        return Jwts.parser()
                .verifyWith(getSigningKey())
                .build()
                .parseSignedClaims(token)  //verifies the token and if galat hua ya expired hua toh it will throw error
                .getPayload();
    }

    public String extractUsername(String token){
        return getAllClaims(token).getSubject();
    }

    public boolean isTokenValid(String token){
        try{
            return !isTokenExpired(token);
        }
        catch (JwtException | IllegalArgumentException e){
            return false;
        }
    }

    public boolean isTokenExpired(String token){
        return getAllClaims(token).getExpiration().before(new Date());
    }
    public String extractUserRole(String token){
        return getAllClaims(token).get("role",String.class);
    }
}
