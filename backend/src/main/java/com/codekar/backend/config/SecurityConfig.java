package com.codekar.backend.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import com.codekar.backend.repository.UserRepository;
import org.springframework.http.HttpMethod;
import org.springframework.security.core.userdetails.*;

@Configuration
public class SecurityConfig {

    @Bean
    public PasswordEncoder passwordEncoder(){
        return new BCryptPasswordEncoder();
    }

    @Bean
    public UserDetailsService users(UserRepository repository) {
        return username -> {
            var account = repository.findByUsername(username);
            if (account == null) throw new UsernameNotFoundException("Unknown account");
            return User.withUsername(account.getUsername()).password(account.getPassword()).roles("USER").build();
        };
    }

    @Bean
    public AuthenticationManager authenticationManager(
            AuthenticationConfiguration config
    ) throws Exception {
        return config.getAuthenticationManager();
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http , jwtAuthenticationFilter jwtAuthenticationFilter) throws Exception{

        // Authentication is exclusively via explicit bearer headers, never cookies.
        http.csrf(csrf -> csrf.disable())
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .requestCache(cache -> cache.disable())
                .authorizeHttpRequests(auth -> auth
                    .requestMatchers(HttpMethod.GET,"/","/index.html","/css/**","/js/**","/assets/**","/health").permitAll()
                    .requestMatchers(HttpMethod.POST,"/api/auth/register","/api/auth/login").permitAll()
                    .requestMatchers(HttpMethod.GET,"/api/problems","/api/problems/*","/api/users/me/submissions","/api/submissions/*").authenticated()
                    .requestMatchers(HttpMethod.POST,"/api/problems/*/submissions","/api/auth/logout").authenticated()
                    .requestMatchers("/api/problems/**").hasRole("ADMIN")
                    .anyRequest().denyAll())
                .exceptionHandling(errors -> errors.authenticationEntryPoint((req,res,ex) -> res.setStatus(401)))
                .headers(headers -> headers.contentSecurityPolicy(csp -> csp.policyDirectives(
                    "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'")))
                .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);
        return http.build();
    }
}
