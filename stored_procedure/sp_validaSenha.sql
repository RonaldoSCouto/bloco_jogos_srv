// FUNÇÃO PARA VALIDAR A SENHA NO PRÓPRIO BANCO
-- DROP FUNCTION public.validasenha(varchar, varchar);

CREATE OR REPLACE FUNCTION public.validasenha(email character varying, senha character varying)
 RETURNS SETOF usuario
 LANGUAGE plpgsql
AS $function$
DECLARE
  v_id uuid;
BEGIN
	SELECT userid INTO v_id from cofre where cofre.email = $1 AND cofre.senha = $2;
 	RETURN QUERY SELECT * from usuario where userid = v_id;
END;
$function$
;
