package com.fluig.sbacem.controllers;

import com.fluig.sbacem.config.*;
import com.fluig.sbacem.dto.ProtheusLogin;
import com.fluig.sbacem.model.*;
import com.fluig.sbacem.services.*;
import org.slf4j.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.*;
import org.springframework.security.authentication.*;
import org.springframework.security.core.*;
import org.springframework.security.core.authority.*;
import org.springframework.security.core.context.*;
import org.springframework.security.core.userdetails.*;
import org.springframework.security.web.authentication.logout.*;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import org.springframework.http.*;

import javax.servlet.http.*;
import java.util.*;

@Controller
public class PortalController {
    Logger logger = LoggerFactory.getLogger(PortalController.class);
    private boolean recoverySuccess, existUser, notExistUser = false;
    private String changeFirstPasswordError, redefinePasswordError, recoveryError = null;

    @Autowired
    private AuthenticationManager authenticationManager;    

    @GetMapping("/")
    public String mainurl(Model model) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || authentication instanceof AnonymousAuthenticationToken)
            return "loginportal";
        return "redirect:/portal";
    }

    @GetMapping("/login")
    public String login(Model model) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || authentication instanceof AnonymousAuthenticationToken)
            return "loginportal";
        return "redirect:/portal";
    }

    @RequestMapping(value = "/clogout", method = RequestMethod.GET)
    public String customLogout(HttpServletRequest request, HttpServletResponse response) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();

        if (authentication != null) {
            new SecurityContextLogoutHandler().logout(request, response, authentication);
        }
        return "redirect:/login";
    }

    @GetMapping("/portal")
    @PreAuthorize("hasAnyRole('ROLE_USER','ROLE_USER_NOT_HOLDER')")
    public String portal(Model model) {
        UserPrincipal userDetails = (UserPrincipal) SecurityContextHolder.getContext().getAuthentication().getDetails();
        if (userDetails != null) {
            if (userDetails.isFirstAccess())
                return "redirect:/primeiroacesso";
            addDefaultModels(userDetails, model);
        }
        return "portal";
    }

    @GetMapping("/meusdados")
    @PreAuthorize("hasAnyRole('ROLE_USER','ROLE_USER_NOT_HOLDER')")
    public String mydata(Model model) {
        UserPrincipal userDetails = (UserPrincipal) SecurityContextHolder.getContext().getAuthentication().getDetails();
        if (userDetails != null) {
            if (userDetails.isFirstAccess())
                return "redirect:/primeiroacesso";
            addDefaultModels(userDetails, model);
        }
        return "meusdados";
    }

    @GetMapping("/pagamentos")
    @PreAuthorize("hasAnyRole('ROLE_USER','ROLE_USER_NOT_HOLDER')")
    public String payments(String cpfCnpj, Model model) {
        UserPrincipal userDetails = (UserPrincipal) SecurityContextHolder.getContext().getAuthentication().getDetails();
        if (userDetails != null) {
            if (userDetails.isFirstAccess())
                return "redirect:/primeiroacesso";
            addDefaultModels(userDetails, model);

            if (cpfCnpj == null || cpfCnpj.isEmpty() || "undefined".equals(cpfCnpj)) {
                cpfCnpj = userDetails.getUsername();
            }
            model.addAttribute("ecad", new ProtheusService().getECAD(""));
            model.addAttribute("userlogin", userDetails.getUsername());
        }
        return "pagamentos";
    }

    @GetMapping("/rendimentos")
    @PreAuthorize("hasAnyRole('ROLE_USER','ROLE_USER_NOT_HOLDER')")
    public String income(Model model) {
        UserPrincipal userDetails = (UserPrincipal) SecurityContextHolder.getContext().getAuthentication().getDetails();
        if (userDetails != null) {
            if (userDetails.isFirstAccess())
                return "redirect:/primeiroacesso";
            addDefaultModels(userDetails, model);
        }
        return "rendimentos";
    }

    @GetMapping("/administrador")
    @PreAuthorize("hasAnyRole('ROLE_USER','ROLE_USER_NOT_HOLDER')")
    public String administrador(String cpfCnpj, Model model) {
        UserPrincipal userDetails = (UserPrincipal) SecurityContextHolder.getContext().getAuthentication().getDetails();
        if (userDetails != null) {
            if (userDetails.isFirstAccess())
                return "redirect:/primeiroacesso";
            addDefaultModels(userDetails, model);
            System.out.println("ADM PORTAL CONTROLLER " + cpfCnpj);

            if (cpfCnpj == null || cpfCnpj.isEmpty() || "undefined".equals(cpfCnpj)) {
                cpfCnpj = userDetails.getUsername();
            }
            System.out.println(cpfCnpj);
            String ecad = new ProtheusService().getECAD(cpfCnpj);
            model.addAttribute("ecadadm", ecad);
            model.addAttribute("usernamepesquisado", userDetails.getName());
            model.addAttribute("userlogin", userDetails.getUsername());
        }
        return "administrador";
    }

    @GetMapping("/repertorios/titular")
    @PreAuthorize("hasAnyRole('ROLE_USER','ROLE_USER_NOT_HOLDER')")
    public String repertoiresHolder(Model model) {
        UserPrincipal userDetails = (UserPrincipal) SecurityContextHolder.getContext().getAuthentication().getDetails();
        if (userDetails != null) {
            if (userDetails.isFirstAccess())
                return "redirect:/primeiroacesso";
            addDefaultModels(userDetails, model);
        }
        return "repertoriosTitular";
    }

    @GetMapping("/repertorios/obra")
    @PreAuthorize("hasAnyRole('ROLE_USER','ROLE_USER_NOT_HOLDER')")
    public String repertoiresWork(Model model) {
        UserPrincipal userDetails = (UserPrincipal) SecurityContextHolder.getContext().getAuthentication().getDetails();
        if (userDetails != null) {
            if (userDetails.isFirstAccess())
                return "redirect:/primeiroacesso";
            addDefaultModels(userDetails, model);
        }
        return "repertoriosObra";
    }

    @GetMapping("/repertorios/fonograma")
    @PreAuthorize("hasAnyRole('ROLE_USER','ROLE_USER_NOT_HOLDER')")
    public String repertoiresPhonogram(Model model) {
        UserPrincipal userDetails = (UserPrincipal) SecurityContextHolder.getContext().getAuthentication().getDetails();
        if (userDetails != null) {
            if (userDetails.isFirstAccess())
                return "redirect:/primeiroacesso";
            addDefaultModels(userDetails, model);
        }
        return "repertoriosFonograma";
    }

    @GetMapping("/demonstrativo")
    @PreAuthorize("hasAnyRole('ROLE_USER','ROLE_USER_NOT_HOLDER')")
    public String statement(Model model) {
        UserPrincipal userDetails = (UserPrincipal) SecurityContextHolder.getContext().getAuthentication().getDetails();
        if (userDetails != null) {
            if (userDetails.isFirstAccess())
                return "redirect:/primeiroacesso";
            addDefaultModels(userDetails, model);
        }
        return "demonstrativo";
    }

    @GetMapping("/primeiroacesso")
    @PreAuthorize("hasAnyRole('ROLE_USER','ROLE_USER_NOT_HOLDER')")
    public String firstAccess(Model model) {
        UserPrincipal userDetails = (UserPrincipal) SecurityContextHolder.getContext().getAuthentication().getDetails();
        if (userDetails != null) {
            if (!userDetails.isFirstAccess())
                return "redirect:/portal";
            addDefaultModels(userDetails, model);
            model.addAttribute("firstAccessError", changeFirstPasswordError);
            changeFirstPasswordError = null;
        }
        return "primeiroacesso";
    }

    @PostMapping("/primeiroacesso")
    @PreAuthorize("hasAnyRole('ROLE_USER','ROLE_USER_NOT_HOLDER')")
    public String changePasswordFirstAccess(HttpServletRequest request, HttpServletResponse response) {
        UserPrincipal userDetails = (UserPrincipal) SecurityContextHolder.getContext().getAuthentication().getDetails();
        if (userDetails != null) {
            int passwordLength = Integer.parseInt(PropertiesConfig.getInstance().getProperty("MIN_PASSWORD_LENGTH"));
            String password = request.getParameter("password");
            String password2 = request.getParameter("password2");

            if (password == null || password.length() == 0) {
                changeFirstPasswordError = "Informe a nova senha.";
            } else if (password2 == null || password2.length() == 0) {
                changeFirstPasswordError = "Repita a nova senha.";
            } else if (!password.equals(password2)) {
                changeFirstPasswordError = "As senhas digitadas são diferentes.";
            } else if (password.equals(userDetails.getPw())) {
                changeFirstPasswordError = "A nova senha não pode ser igual à anterior.";
            } else if (password.length() < passwordLength) {
                changeFirstPasswordError = "A nova senha deve ter no mínimo " + passwordLength + " caracteres.";
            } else {
                boolean result = new ProtheusService().changePassword(password);
                if (!result) {
                    logger.error(
                            "[PORTAL ASSOCIADO] Ocorreu um erro ao alterar a senha. Verifique se o serviço Protheus está ativo.");
                    changeFirstPasswordError = "Ocorreu um erro ao alterar a senha. Tente novamente em breve.";
                    return "redirect:/primeiroacesso";
                }
            }
        }
        return "redirect:/portal";
    }

    @GetMapping("/redefinir/{uuid}")
    public String changePassword(@PathVariable(value = "uuid") String uuid, Model model) {
        FluigService fluigService = new FluigService();

        if (uuid == null || uuid.equals("") || !fluigService.isUUIDValid(uuid)) {
            model.addAttribute("doesNotExist", "O link informado expirou ou não existe.");
        } else if (redefinePasswordError != null && !redefinePasswordError.equals("")) {
            model.addAttribute("error", redefinePasswordError);
            redefinePasswordError = null;
        } else {
            model.addAttribute("uuid", uuid);
        }
        return "redefinir";
    }

    @PostMapping("/redefinir")
    public String changePassword(HttpServletRequest request, HttpServletResponse response) {
        FluigService fluigService = new FluigService();
        int passwordLength = Integer.parseInt(PropertiesConfig.getInstance().getProperty("MIN_PASSWORD_LENGTH"));
        String password = request.getParameter("password");
        String password2 = request.getParameter("password2");
        String uuid = request.getParameter("uuid");

        if (password.length() == 0) {
            redefinePasswordError = "Informe a nova senha.";
        } else if (password2.length() == 0) {
            redefinePasswordError = "Repita a nova senha.";
        } else if (!password.equals(password2)) {
            redefinePasswordError = "As senhas digitadas são diferentes.";
        } else if (password.length() < passwordLength) {
            redefinePasswordError = "A nova senha deve ter no mínimo " + passwordLength + " caracteres.";
        } else {
            String result = fluigService.redefineForgottenPassword(uuid, password);
            if (!result.equals("ok"))
                redefinePasswordError = result;
        }

        if (redefinePasswordError != null)
            return "redirect:/redefinir/" + uuid;

        return "redirect:/login";
    }

    @GetMapping("/recuperar")
    public String recoveryPassword(Model model) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || authentication instanceof AnonymousAuthenticationToken) {
            if (recoveryError != null) {
                model.addAttribute("emailError", recoveryError);
                recoveryError = null;
            } else if (recoverySuccess) {
                model.addAttribute("sent", true);
                recoverySuccess = false;
            }
            return "recuperar";
        }
        return "redirect:/portal";
    }

    @PostMapping("/recuperar")
    public String recoveryPassword(HttpServletRequest request, HttpServletResponse response) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || authentication instanceof AnonymousAuthenticationToken) {
            String cpfcnpj = request.getParameter("cpfcnpj");
            if (cpfcnpj == null) {
                recoveryError = "Informe o CPF ou CNPJ";
            } else {
                String result = new FluigService().createRecoveryRegistry(cpfcnpj);
                if (result != null && result.equals("ok"))
                    recoverySuccess = true;
                else
                    recoveryError = result;
            }
            return "redirect:/recuperar";
        }
        return "redirect:/portal";
    }

    @GetMapping("/acesso")
    public String requestAccess(Model model) {
        if (existUser) {
            model.addAttribute("existUser", true);
            existUser = false;
        } else if (notExistUser) {
            model.addAttribute("notExistUser", true);
            notExistUser = false;
        }
        return "acesso";
    }

    @PostMapping("/acesso")
    public String requestAccess(HttpServletRequest request, HttpServletResponse response) {
        String cpfcnpj = request.getParameter("cpfcnpj");
        ProtheusService service = new ProtheusService();
        String email = service.getEmailFromCPFCNPJ(cpfcnpj);

        if (email == null) {
            notExistUser = true;
        } else {
            Map<String, String> params = new HashMap<String, String>();
            params.put("LINK_PORTAL", PropertiesConfig.getInstance().getProperty("DOMAIN") + "/associado/");
            params.put("LINK_RECUPERAR_SENHA",
                    PropertiesConfig.getInstance().getProperty("DOMAIN") + "/associado/recuperar");
            new FluigService().sendFluigMail(email, PropertiesConfig.getInstance().getProperty("DEFAULT_SENDER"),
                    "Requisitar acesso ao Portal Associado SBACEM", "requisitar_acesso", params);
            existUser = true;
        }

        return "redirect:/acesso";
    }

    @GetMapping("/obras")
    @PreAuthorize("hasRole('ROLE_USER')")
    public String works(Model model) {
        UserPrincipal userDetails = (UserPrincipal) SecurityContextHolder.getContext().getAuthentication().getDetails();
        if (userDetails != null) {
            if (userDetails.isFirstAccess())
                return "redirect:/primeiroacesso";
            addDefaultModels(userDetails, model);
        }
        return "obras";
    }

    @GetMapping("/fonogramas")
    @PreAuthorize("hasRole('ROLE_USER')")
    public String phonograms(Model model) {
        UserPrincipal userDetails = (UserPrincipal) SecurityContextHolder.getContext().getAuthentication().getDetails();
        if (userDetails != null) {
            if (userDetails.isFirstAccess())
                return "redirect:/primeiroacesso";
            addDefaultModels(userDetails, model);
        }
        return "fonogramas";
    }

    @GetMapping("/fonogramaExterno")
    @PreAuthorize("hasRole('ROLE_USER')")
    public String fonogramaExterno(Model model) {
 
       UserPrincipal userDetails = (UserPrincipal)SecurityContextHolder.getContext().getAuthentication().getDetails();
       if (userDetails != null) {
          if (userDetails.isFirstAccess()) {
             return "redirect:/primeiroacesso";
          }
 
          String ecad = (new ProtheusService()).getECAD("");
          // A URL do conteúdo externo
          //String externalUrl = "https://sbacem-telas.backstage.mus.br/cadastroOnline?completo=false&cliente=10408213";
          String externalUrl = "https://sbacem-telas.backstage.mus.br/cadastroOnline?completo=false&cliente="+ecad;
          model.addAttribute("externalUrl", externalUrl);
 
          this.addDefaultModels(userDetails, model);
       }
 
       return "fonogramaExterno";
    }

    private boolean containsRole(String role, Collection<SimpleGrantedAuthority> authority) {
        for (Iterator<SimpleGrantedAuthority> iterator = authority.iterator(); iterator.hasNext();) {
            if (iterator.next().getAuthority().equals(role))
                return true;
        }
        return false;
    }

    private void addDefaultModels(UserPrincipal userDetails, Model model) {
        model.addAttribute("username", userDetails.getName());
        model.addAttribute("firstAccess", userDetails.isFirstAccess());
        model.addAttribute("hasPermission",
                containsRole("ROLE_USER", (Collection<SimpleGrantedAuthority>) userDetails.getAuthorities()));
        model.addAttribute("hasPermissionMaster",
                containsRole("ROLE_MASTER", (Collection<SimpleGrantedAuthority>) userDetails.getAuthorities()));
    }

   @PostMapping("/auth/token")
    public ResponseEntity<?> authenticateWithToken(@RequestBody Map<String, String> body, HttpServletRequest request) {
        String token = body.get("token");
    logger.info("Token recebido via API..."+token);
        // Criando um objeto Authentication com o token fixo
        UsernamePasswordAuthenticationToken authenticationToken = new UsernamePasswordAuthenticationToken(token, null);
    
        try {
            // Autenticando o token através do AuthenticationManager
            Authentication authentication = authenticationManager.authenticate(authenticationToken);
            logger.info("[PORTAL ASSOCIADO] Usuário está autenticado? "+authentication.isAuthenticated());
            // Verifique se a autenticação foi bem-sucedida
            if (authentication != null && authentication.isAuthenticated()) {
                // Atualiza o SecurityContextHolder com a autenticação válida
                SecurityContextHolder.getContext().setAuthentication(authentication);
    
            // Retorna a resposta de sucesso com status 200
            SuccessResponseToken successResponse = new SuccessResponseToken("Autenticação realizada com sucesso.", HttpStatus.OK.value());
            return ResponseEntity.ok(successResponse);
            } else {
                // Caso a autenticação falhe

                HttpSession session = request.getSession(false);
                if (session != null) {
                    session.invalidate();
                }
                SecurityContextHolder.clearContext();                

                ErrorResponseToken errorResponse = new ErrorResponseToken("Token inválido ou não autorizado", HttpStatus.UNAUTHORIZED.value());
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(errorResponse);
            }
        } catch (AuthenticationException e) {
            // Caso a autenticação falhe
            logger.error("[PORTAL ASSOCIADO] Problemas para autenticar usuário por token "+e.getMessage());

            HttpSession session = request.getSession(false);
            if (session != null) {
                session.invalidate();
            }
            SecurityContextHolder.clearContext();            

            ErrorResponseToken errorResponse = new ErrorResponseToken("Token inválido ou não autorizado", HttpStatus.UNAUTHORIZED.value());
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(errorResponse);
        }
    }    
}