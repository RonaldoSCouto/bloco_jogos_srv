-- executar 1 por vez
-- 1 . FUNCTION
-- DROP FUNCTION public.lastupdt_cria_userid();

CREATE OR REPLACE FUNCTION public.lastupdt_cria_userid()
	RETURNS trigger
	LANGUAGE plpgsql
AS $function$
	BEGIN
	 INSERT into public.lastupdate (userid)
	    VALUES (NEW.userid);
	    RETURN NEW;
	END;
$function$

-- 2 . TRIGGER
CREATE TRIGGER trg_lastupdt_cria_userid
AFTER INSERT ON public.usuario
FOR EACH ROW
EXECUTE function lastupdt_cria_userid();