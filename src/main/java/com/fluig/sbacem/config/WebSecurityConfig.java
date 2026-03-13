package com.fluig.sbacem.config;

import com.fluig.sbacem.config.security.*;
import org.springframework.beans.factory.annotation.*;
import org.springframework.context.annotation.*;
import org.springframework.security.authentication.*;
import org.springframework.security.config.annotation.authentication.builders.*;
import org.springframework.security.config.annotation.method.configuration.*;
import org.springframework.security.config.annotation.web.builders.*;
import org.springframework.security.config.annotation.web.configuration.*;
import org.springframework.security.web.*;
import org.springframework.security.web.util.matcher.*;

@Configuration
//@EnableWebSecurity
@EnableGlobalMethodSecurity(
        prePostEnabled = true,
        securedEnabled = true,
        jsr250Enabled = true)
@ComponentScan("com.fluig.sbacem.config.security")
public class WebSecurityConfig {

    @Autowired
    private CustomAuthenticationProvider authProvider;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                .authorizeRequests()
                .antMatchers("/login","/recuperar","/redefinir/**", "/acesso", "/css/**", "/js/**", "/img/**", "/api/**", "/auth/**").permitAll()
//                .antMatchers("/associado/portal", "/associado/meusdados", "/associado/pagamentos", "/associado/demonstrativo", "/associado/repertorios/**").hasRole("USER_NOT_HOLDER")
                .antMatchers("/associado/**").hasAnyRole().anyRequest().authenticated()
                .and()
                .formLogin().loginPage("/login").defaultSuccessUrl("/portal").permitAll()
                .failureUrl("/login?error=true").permitAll()
                .and()
                .logout().logoutRequestMatcher(new AntPathRequestMatcher("/clogout"))
                .logoutSuccessUrl("/").deleteCookies("JSESSIONID")
                .invalidateHttpSession(true);
        //.and()
        //.exceptionHandling().accessDeniedPage("/login?error=true");
        http.csrf().disable();
        http.requestCache().disable();
        return http.build();
    }

    @Bean
    public AuthenticationManager authManager(HttpSecurity http) throws Exception {
        AuthenticationManagerBuilder authenticationManagerBuilder = http.getSharedObject(AuthenticationManagerBuilder.class);
        authenticationManagerBuilder.authenticationProvider(authProvider);
        return authenticationManagerBuilder.build();
    }
}