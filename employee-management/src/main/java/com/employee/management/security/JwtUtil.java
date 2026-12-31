
package com.employee.management.security;

import java.util.Date;
import java.security.Key;

import javax.crypto.SecretKey;

import org.springframework.stereotype.Component;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;

@Component
public class JwtUtil {

    private final String secret =
        "VGhpc0lzQVNlY3VyZVNlY3JldEtleUZvckVtcGxveWVlTWFuYWdlbWVudDEyMzQ1Njc4OTA=";

    private Key getKey() {
        return Keys.hmacShaKeyFor(
            Decoders.BASE64.decode(secret)
        );
    }

    // Generate JWT Token
    public String generateToken(String username) {

        return Jwts.builder()
                .subject(username)
                .issuedAt(new Date())
                .expiration(
                    new Date(System.currentTimeMillis() + 86400000)
                )
                .signWith((SecretKey) getKey())
                .compact();
    }

    // Extract Username
    public String extractUsername(String token) {

        return extractClaims(token).getSubject();
    }

    // Extract Claims
    private Claims extractClaims(String token) {

        return Jwts.parser()
                .verifyWith((SecretKey) getKey())
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }

    // Validate Token
    public boolean validateToken(String token, String username) {

        Claims claims = extractClaims(token);

        return claims.getSubject().equals(username)
                && claims.getExpiration().after(new Date());
    }
}
