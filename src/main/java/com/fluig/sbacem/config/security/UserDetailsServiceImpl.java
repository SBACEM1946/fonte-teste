package com.fluig.sbacem.config.security;

import com.fluig.sbacem.services.UserService;
import org.slf4j.*;
import org.springframework.security.core.userdetails.*;
import org.springframework.stereotype.Service;

@Service
public class UserDetailsServiceImpl implements UserDetailsService {
    private final Logger logger = LoggerFactory.getLogger(UserDetailsServiceImpl.class);
    final UserService userService;

    public UserDetailsServiceImpl(UserService userService) {
        this.userService = userService;
    }

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        //logger.info("[PORTAL ASSOCIADO] Início do login para: {}", username);
        UserDetails userPrincipal = null;

        if (isFixedToken(username)) {
            logger.info("[PORTAL ASSOCIADO] Autenticação via Token..."+username);
        }else{
            if (username == null || username.isEmpty()) {
                logger.error("[PORTAL ASSOCIADO] Erro login: Username está vazio ou nulo.");
                throw new UsernameNotFoundException("Username está vazio ou nulo.");
            }
    
            if (username.startsWith("ÞÞÞ") || username.split("ÞÞÞ").length < 2) {
                logger.error("[PORTAL ASSOCIADO] Erro login: Usuário ou senha não informado. Valor recebido: {}", username);
                throw new UsernameNotFoundException("Usuário ou senha não informado: " + username);
            }
        }        

        try {

            if (isFixedToken(username)) {
                return userPrincipal = userService.getProtheusUserByToken(username);
            }else{
                //logger.info("[PORTAL ASSOCIADO] Chamando getProtheusUser com: {}", username);
                userPrincipal = userService.getProtheusUser(username);
            }


            if (userPrincipal == null) {
                //logger.error("[PORTAL ASSOCIADO] Erro login: Retorno nulo do serviço REST Protheus para: {}", username);
                throw new UsernameNotFoundException("Usuário não encontrado para: " + username);
            }

            if (!userPrincipal.isEnabled()) {
                logger.error("[PORTAL ASSOCIADO] Erro login: Usuário {} bloqueado ou status NOK",
                        username.split("ÞÞÞ")[0]);
                throw new UsernameNotFoundException("Usuário bloqueado ou status NOK: " + username);
            }

            logger.info("[PORTAL ASSOCIADO] Login bem-sucedido para: {}", username.split("ÞÞÞ")[0]);
            return userPrincipal;

        } catch (Exception e) {
            logger.error("[PORTAL ASSOCIADO] Erro inesperado ao autenticar usuário: {} - {}", username, e.getMessage());
            e.printStackTrace();
            throw new UsernameNotFoundException("Erro interno ao autenticar usuário: " + username);
        }
    } 

    public boolean isFixedToken(String name) {
        // Verifica se o nome é um token fixo
        return name != null && name.startsWith("fixed-token-prefix");  // Exemplo de lógica de identificação
    }    
}