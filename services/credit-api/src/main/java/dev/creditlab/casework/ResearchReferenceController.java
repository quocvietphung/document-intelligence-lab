package dev.creditlab.casework;

import dev.creditlab.platform.ApprovedResearchSamples;
import java.nio.file.*;
import java.util.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationToken;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

/** Only hash-pinned third-party research samples from the private reference folder. Never an arbitrary file browser. */
@RestController
@PreAuthorize("hasAnyRole('ADVISOR','REVIEWER','ADMIN')")
public class ResearchReferenceController {
  private final Path folder;
  public ResearchReferenceController(@Value("${PAYROLL_REFERENCE_ROOT:}") String root) {
    folder=root.isBlank()?null:Path.of(root).toAbsolutePath().normalize();
  }
  private byte[] bytes(String name) {
    if(!ApprovedResearchSamples.isApproved(name))throw new ResponseStatusException(HttpStatus.NOT_FOUND,"Unknown reference");
    try {
      if(folder==null)throw new IllegalStateException();
      Path file=folder.resolve(name);
      if(!Files.isRegularFile(file,LinkOption.NOFOLLOW_LINKS)||Files.size(file)>3_000_000)throw new IllegalStateException();
      byte[] content=Files.readAllBytes(file);
      if(!ApprovedResearchSamples.matches(name,content))throw new IllegalStateException();
      return content;
    } catch(Exception error) { throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE,"Private reference unavailable"); }
  }
  @GetMapping("/api/cases/research-references")
  public ResponseEntity<?> read(@RequestParam(required=false) String sample,Authentication authentication) {
    if(!(authentication instanceof JwtAuthenticationToken token)
        ||token.getToken().getClaimAsString("tenant_id")==null
        ||token.getToken().getClaimAsString("tenant_id").isBlank())throw new AccessDeniedException("Verified tenant required");
    var response=ResponseEntity.ok().header("Cache-Control","private, no-store").header("X-Content-Type-Options","nosniff");
    if(sample!=null) {
      byte[] content=bytes(sample);
      return response.contentType(MediaType.APPLICATION_PDF)
          .header("Content-Disposition","inline; filename=\""+sample+"\"").body(content);
    }
    var files=new ArrayList<Map<String,Object>>();
    for(String name:new TreeSet<>(ApprovedResearchSamples.names())) {
      boolean available;
      try { bytes(name);available=true; } catch(ResponseStatusException unavailable) { available=false; }
      files.add(Map.of("file",name,"available",available));
    }
    return response.body(Map.of("references",files));
  }
}
